import { useRef, useState } from 'react'
import Reveal from '../components/Reveal'
import { SITE } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import { sanitizeUrl, stripControlChars, stripLineBreaks } from '../utils/security'

// Service d'envoi : Web3Forms (la clé d'accès peut être publique)
const FORM_ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = ''

const PAGE_LOADED_AT = Date.now()
const MIN_HUMAN_DELAY_MS = 1500
const COOLDOWN_MS = 60000
const REQUEST_TIMEOUT_MS = 25000
const COOLDOWN_KEY = 'mh_portfolio_last_submit'
const MESSAGE_MAX = 2000

let lastSubmitMemory = 0

function getLastSubmitTime() {
  try {
    const saved = Number(window.sessionStorage.getItem(COOLDOWN_KEY) || 0)
    return Math.max(lastSubmitMemory, Number.isFinite(saved) ? saved : 0)
  } catch {
    return lastSubmitMemory
  }
}

function setLastSubmitTime(ts) {
  lastSubmitMemory = ts
  try {
    window.sessionStorage.setItem(COOLDOWN_KEY, String(ts))
  } catch {
    // Stockage indisponible (mode privé strict)
  }
}

function isLocalPreviewEnv() {
  return ['file:', 'about:', 'blob:', 'data:'].includes(window.location.protocol)
}

// Retourne le code d'erreur d'un champ (chaîne vide si valide).
// Le texte correspondant est traduit à l'affichage (voir i18n/ui.js).
function validate(key, raw) {
  const val = raw.trim()
  switch (key) {
    case 'name':
      if (val.length < 2) return 'nameShort'
      if (val.length > 100) return 'nameLong'
      return ''
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val) && val.length <= 150 ? '' : 'emailInvalid'
    case 'subject':
      if (val.length < 3) return 'subjectShort'
      if (val.length > 150) return 'subjectLong'
      return ''
    case 'message':
      if (val.length < 10) return 'messageShort'
      if (val.length > MESSAGE_MAX) return 'messageLong'
      return ''
    default:
      return ''
  }
}

const EMPTY = { name: '', email: '', subject: '', message: '' }
const KEYS = Object.keys(EMPTY)

export default function Contact() {
  const { t } = useLang()
  const formRef = useRef(null)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState(EMPTY) // codes d'erreur par champ
  const [honey, setHoney] = useState('')
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null) // { kind, key, retry, params }

  const showStatus = (kind, key, retry = false, params) => setStatus({ kind, key, retry, params })

  const checkField = (key, value = values[key]) => {
    const code = validate(key, value)
    setErrors((prev) => ({ ...prev, [key]: code }))
    return !code
  }

  const handleChange = (key) => (event) => {
    const value = event.target.value
    setValues((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) checkField(key, value)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    // 1. Anti-robot : honeypot + délai minimal
    if (honey.trim() !== '') {
      showStatus('success', 'honeypot')
      setValues(EMPTY)
      setHoney('')
      return
    }
    if (Date.now() - PAGE_LOADED_AT < MIN_HUMAN_DELAY_MS) {
      showStatus('warning', 'tooFast')
      return
    }

    // 2. Validation des champs
    const allValid = KEYS.map((key) => checkField(key)).every(Boolean)
    if (!allValid) {
      showStatus('error', 'fixFields')
      return
    }

    // 3. Nettoyage strict des données
    const payload = {
      name: stripLineBreaks(values.name).slice(0, 100),
      email: stripLineBreaks(values.email).slice(0, 150),
      subject: stripLineBreaks(values.subject).slice(0, 150),
      message: stripControlChars(values.message).slice(0, MESSAGE_MAX),
    }

    // 4. Anti-flood côté client
    const elapsed = Date.now() - getLastSubmitTime()
    if (elapsed < COOLDOWN_MS) {
      showStatus('warning', 'cooldown', false, Math.ceil((COOLDOWN_MS - elapsed) / 1000))
      return
    }

    // 5. Aperçu local : l'envoi nécessite un site hébergé en ligne
    if (isLocalPreviewEnv()) {
      showStatus('warning', 'localPreview')
      return
    }

    // 6. Clé d'accès présente ?
    if (!ACCESS_KEY || ACCESS_KEY === 'COLLEZ_VOTRE_CLE_ICI') {
      showStatus('error', 'notConfigured')
      return
    }

    // 7. Vérification du protocole de l'endpoint
    const safeEndpoint = sanitizeUrl(FORM_ENDPOINT)
    if (!safeEndpoint || !safeEndpoint.startsWith('https://')) {
      showStatus('error', 'endpoint', true)
      return
    }

    // 8. Envoi asynchrone avec délai maximal
    setStatus(null)
    setSending(true)
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(safeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal,
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: payload.name,
          email: payload.email,
          subject: `${t.contact.emailSubjectPrefix} ${payload.subject}`,
          message: payload.message,
        }),
      })
      window.clearTimeout(timeoutId)

      let data = null
      try {
        data = await response.json()
      } catch {
        data = null
      }

      if (response.ok && data && (data.success === true || data.success === 'true')) {
        setLastSubmitTime(Date.now())
        showStatus('success', 'success')
        setValues(EMPTY)
        setErrors(EMPTY)
      } else {
        showStatus('warning', 'sendFailed', true)
      }
    } catch (err) {
      window.clearTimeout(timeoutId)
      showStatus('warning', err && err.name === 'AbortError' ? 'timeout' : 'network', true)
    } finally {
      setSending(false)
    }
  }

  const field = (key) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    onChange: handleChange(key),
    onBlur: () => checkField(key),
  })

  const errorText = (key) => (errors[key] ? t.contact.errors[errors[key]] : '')

  // Le message de statut est traduit à l'affichage : il suit donc le changement de langue
  const statusMessage = status ? t.contact.status[status.key] : ''
  const statusText = typeof statusMessage === 'function' ? statusMessage(status.params) : statusMessage

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">{t.contact.eyebrow}</span>
        <h1 className="page-title">{t.contact.title}</h1>
        <p className="page-subtitle">{t.contact.subtitle}</p>
      </div>

      <div className="contact-grid">
        <Reveal className="contact-panel">
          <h2 className="form-title">{t.contact.formTitle}</h2>
          <p className="form-intro">{t.contact.formIntro}</p>

          <form ref={formRef} className="contact-form" noValidate onSubmit={handleSubmit}>
            {/* Champ piège anti-robot */}
            <div className="honeypot-field" aria-hidden="true">
              <label htmlFor="honeyField">{t.contact.honeyLabel}</label>
              <input
                type="text"
                id="honeyField"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honey}
                onChange={(event) => setHoney(event.target.value)}
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">{t.contact.name}</label>
                <input
                  type="text"
                  className={`form-input${errors.name ? ' is-invalid' : ''}`}
                  placeholder={t.contact.namePlaceholder}
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  {...field('name')}
                />
                <span className="field-error" aria-live="polite">{errorText('name')}</span>
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">{t.contact.email}</label>
                <input
                  type="email"
                  className={`form-input${errors.email ? ' is-invalid' : ''}`}
                  placeholder={t.contact.emailPlaceholder}
                  required
                  maxLength={150}
                  autoComplete="email"
                  {...field('email')}
                />
                <span className="field-error" aria-live="polite">{errorText('email')}</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">{t.contact.subject}</label>
              <input
                type="text"
                className={`form-input${errors.subject ? ' is-invalid' : ''}`}
                placeholder={t.contact.subjectPlaceholder}
                required
                minLength={3}
                maxLength={150}
                {...field('subject')}
              />
              <span className="field-error" aria-live="polite">{errorText('subject')}</span>
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="contact-message" className="form-label">{t.contact.message}</label>
                <span className="char-counter">{values.message.length} / {MESSAGE_MAX}</span>
              </div>
              <textarea
                className={`form-textarea${errors.message ? ' is-invalid' : ''}`}
                placeholder={t.contact.messagePlaceholder}
                required
                minLength={10}
                maxLength={MESSAGE_MAX}
                {...field('message')}
              />
              <span className="field-error" aria-live="polite">{errorText('message')}</span>
            </div>

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? (
                t.contact.sending
              ) : (
                <>
                  <span>{t.contact.send}</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>

            <div
              className={status ? `form-status is-visible is-${status.kind}` : 'form-status'}
              role="status"
              aria-live="polite"
            >
              {status && (
                <>
                  <div>{statusText}</div>
                  {status.retry && (
                    <div className="fallback-actions">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => formRef.current?.requestSubmit()}
                      >
                        {t.contact.retry}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            <p className="form-note">{t.contact.note1}</p>
            <p className="form-note">
              {t.contact.note2}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </form>
        </Reveal>
      </div>
    </div>
  )
}
