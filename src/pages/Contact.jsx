import { useRef, useState } from "react";
import Reveal from "../components/Reveal";
import { SITE } from "../data/content";
import {
  sanitizeUrl,
  stripControlChars,
  stripLineBreaks,
} from "../utils/security";

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${SITE.email}`;
const PAGE_LOADED_AT = Date.now();
const MIN_HUMAN_DELAY_MS = 1500;
const COOLDOWN_MS = 60000;
const REQUEST_TIMEOUT_MS = 25000;
const COOLDOWN_KEY = "mh_portfolio_last_submit";
const MESSAGE_MAX = 2000;

let lastSubmitMemory = 0;

function getLastSubmitTime() {
  try {
    const saved = Number(window.sessionStorage.getItem(COOLDOWN_KEY) || 0);
    return Math.max(lastSubmitMemory, Number.isFinite(saved) ? saved : 0);
  } catch {
    return lastSubmitMemory;
  }
}

function setLastSubmitTime(ts) {
  lastSubmitMemory = ts;
  try {
    window.sessionStorage.setItem(COOLDOWN_KEY, String(ts));
  } catch {
    // Stockage indisponible (mode privé strict)
  }
}

function isLocalPreviewEnv() {
  return ["file:", "about:", "blob:", "data:"].includes(
    window.location.protocol,
  );
}

// Retourne le message d'erreur d'un champ (chaîne vide si valide)
function validate(key, raw) {
  const val = raw.trim();
  switch (key) {
    case "name":
      if (val.length < 2)
        return "Veuillez indiquer votre nom (2 caractères minimum).";
      if (val.length > 100) return "Nom trop long (100 caractères max).";
      return "";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val) && val.length <= 150
        ? ""
        : "Veuillez saisir une adresse email valide.";
    case "subject":
      if (val.length < 3)
        return "Veuillez préciser l'objet (3 caractères minimum).";
      if (val.length > 150) return "Objet trop long (150 caractères max).";
      return "";
    case "message":
      if (val.length < 10)
        return "Votre message doit contenir au moins 10 caractères.";
      if (val.length > MESSAGE_MAX)
        return "Message trop long (2000 caractères max).";
      return "";
    default:
      return "";
  }
}

const EMPTY = { name: "", email: "", subject: "", message: "" };
const KEYS = Object.keys(EMPTY);

export default function Contact() {
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState(EMPTY);
  const [honey, setHoney] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { kind, message, retry }

  const showStatus = (kind, message, retry = false) =>
    setStatus({ kind, message, retry });

  const checkField = (key, value = values[key]) => {
    const message = validate(key, value);
    setErrors((prev) => ({ ...prev, [key]: message }));
    return !message;
  };

  const handleChange = (key) => (event) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) checkField(key, value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // 1. Anti-robot : honeypot + délai minimal
    if (honey.trim() !== "") {
      showStatus("success", "Merci, votre demande a bien été prise en compte.");
      setValues(EMPTY);
      setHoney("");
      return;
    }
    if (Date.now() - PAGE_LOADED_AT < MIN_HUMAN_DELAY_MS) {
      showStatus("warning", "Veuillez patienter une seconde puis réessayer.");
      return;
    }

    // 2. Validation des champs
    const allValid = KEYS.map((key) => checkField(key)).every(Boolean);
    if (!allValid) {
      showStatus(
        "error",
        "Veuillez corriger les champs signalés en rouge avant d'envoyer.",
      );
      return;
    }

    // 3. Nettoyage strict des données
    const payload = {
      name: stripLineBreaks(values.name).slice(0, 100),
      email: stripLineBreaks(values.email).slice(0, 150),
      subject: stripLineBreaks(values.subject).slice(0, 150),
      message: stripControlChars(values.message).slice(0, MESSAGE_MAX),
    };

    // 4. Anti-flood côté client
    const elapsed = Date.now() - getLastSubmitTime();
    if (elapsed < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      showStatus(
        "warning",
        `Merci de patienter ${waitSec} s avant d'envoyer un nouveau message.`,
      );
      return;
    }

    // 5. Aperçu local : FormSubmit exige une URL publique HTTPS
    if (isLocalPreviewEnv()) {
      showStatus(
        "warning",
        "Vous testez la page dans un aperçu local : l'envoi automatique fonctionnera une fois le site hébergé en ligne (par exemple sur GitHub Pages).",
      );
      return;
    }

    // 6. Vérification du protocole de l'endpoint
    const safeEndpoint = sanitizeUrl(FORM_ENDPOINT);
    if (!safeEndpoint || !safeEndpoint.startsWith("https://")) {
      showStatus(
        "error",
        "Le service d'envoi est temporairement indisponible. Merci de réessayer un peu plus tard.",
        true,
      );
      return;
    }

    // 7. Envoi asynchrone avec délai maximal
    setStatus(null);
    setSending(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS,
    );

    try {
      const response = await fetch(safeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "omit",
        cache: "no-store",
        signal: controller.signal,
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          _replyto: payload.email,
          _subject: `[Portfolio] ${payload.subject}`,
          message: payload.message,
          _template: "table",
        }),
      });
      window.clearTimeout(timeoutId);

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (
        response.ok &&
        data &&
        (data.success === true || data.success === "true")
      ) {
        setLastSubmitTime(Date.now());
        showStatus(
          "success",
          "Merci ! Votre message a bien été transmis. Je vous répondrai dans les plus brefs délais.",
        );
        setValues(EMPTY);
        setErrors(EMPTY);
      } else if (
        data &&
        typeof data.message === "string" &&
        /activate/i.test(data.message)
      ) {
        showStatus(
          "warning",
          "Le formulaire est en attente de sa première activation. Merci de réessayer un peu plus tard.",
          true,
        );
      } else {
        showStatus(
          "warning",
          "L'envoi automatique n'a pas pu aboutir pour le moment. Votre message est conservé : vous pouvez réessayer dans quelques instants.",
          true,
        );
      }
    } catch (err) {
      window.clearTimeout(timeoutId);
      showStatus(
        "warning",
        err && err.name === "AbortError"
          ? "Le serveur met plus de temps que prévu à répondre. Votre message est conservé : vous pouvez réessayer dans quelques instants."
          : "Impossible de joindre le service d'envoi pour le moment. Votre message est conservé : vous pouvez réessayer dans quelques instants.",
        true,
      );
    } finally {
      setSending(false);
    }
  };

  const field = (key) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    onChange: handleChange(key),
    onBlur: () => checkField(key),
  });

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Échangeons</span>
        <h1 className="page-title">Me contacter</h1>
        <p className="page-subtitle">
          Disponible sur Bordeaux Métropole pour échanger sur une opportunité en
          support IT, administration systèmes &amp; réseaux ou développement
          web.
        </p>
      </div>

      <div className="contact-grid">
        <Reveal className="contact-panel">
          <h2 className="form-title">Envoyer un message</h2>
          <p className="form-intro">
            Tous les champs sont requis. Les messages sont transmis de façon
            sécurisée vers ma messagerie.
          </p>

          <form
            ref={formRef}
            className="contact-form"
            noValidate
            onSubmit={handleSubmit}
          >
            {/* Champ piège anti-robot */}
            <div className="honeypot-field" aria-hidden="true">
              <label htmlFor="honeyField">Ne pas remplir ce champ</label>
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
                <label htmlFor="contact-name" className="form-label">
                  Nom complet
                </label>
                <input
                  type="text"
                  className={`form-input${errors.name ? " is-invalid" : ""}`}
                  placeholder="Ex. Camille Dupont"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  {...field("name")}
                />
                <span className="field-error" aria-live="polite">
                  {errors.name}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Votre email
                </label>
                <input
                  type="email"
                  className={`form-input${errors.email ? " is-invalid" : ""}`}
                  placeholder="vous@entreprise.fr"
                  required
                  maxLength={150}
                  autoComplete="email"
                  {...field("email")}
                />
                <span className="field-error" aria-live="polite">
                  {errors.email}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Objet
              </label>
              <input
                type="text"
                className={`form-input${errors.subject ? " is-invalid" : ""}`}
                placeholder="Ex. Opportunité Support IT N1/N2"
                required
                minLength={3}
                maxLength={150}
                {...field("subject")}
              />
              <span className="field-error" aria-live="polite">
                {errors.subject}
              </span>
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <span className="char-counter">
                  {values.message.length} / {MESSAGE_MAX}
                </span>
              </div>
              <textarea
                className={`form-textarea${errors.message ? " is-invalid" : ""}`}
                placeholder="Décrivez votre besoin ou votre proposition…"
                required
                minLength={10}
                maxLength={MESSAGE_MAX}
                {...field("message")}
              />
              <span className="field-error" aria-live="polite">
                {errors.message}
              </span>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={sending}
            >
              {sending ? (
                "Envoi en cours…"
              ) : (
                <>
                  <span>Envoyer le message</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>

            <div
              className={
                status
                  ? `form-status is-visible is-${status.kind}`
                  : "form-status"
              }
              role="status"
              aria-live="polite"
            >
              {status && (
                <>
                  <div>{status.message}</div>
                  {status.retry && (
                    <div className="fallback-actions">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => formRef.current?.requestSubmit()}
                      >
                        Réessayer l'envoi
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            <p className="form-note">
              Envoi automatique et sécurisé via FormSubmit. En cas de lenteur
              passagère du serveur, votre message reste conservé pour vous
              permettre de réessayer facilement.
            </p>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
