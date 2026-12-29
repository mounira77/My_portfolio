import { SITE } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import { cvHref } from '../i18n/useLocalizedData'

export default function Footer() {
  const { lang, t } = useLang()

  const scrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {SITE.name}. {t.footer.rights}</p>
        <div className="footer-links">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={cvHref(SITE, lang)} target="_blank" rel="noopener noreferrer">{t.footer.cv}</a>
          <button type="button" className="back-to-top" aria-label={t.footer.topAria} onClick={scrollTop}>
            {t.footer.top}
          </button>
        </div>
      </div>
    </footer>
  )
}
