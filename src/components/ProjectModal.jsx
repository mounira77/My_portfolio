import { useEffect, useRef } from "react";
import { sanitizeUrl } from "../utils/security";
import SvgMarkup from "./SvgMarkup";

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  // Focus, blocage du défilement, touche Échap, restauration du focus à la fermeture
  useEffect(() => {
    if (!project) return undefined;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      if (previouslyFocused && typeof previouslyFocused.focus === "function")
        previouslyFocused.focus();
    };
  }, [project, onClose]);

  if (!project) return null;
  const github = sanitizeUrl(project.githubUrl);
  const live = sanitizeUrl(project.liveUrl);

  // Rend un texte cliquable vers le site en ligne (si un lien existe)
  const linkify = (text, label) => {
    if (!live) return text;
    const idx = text.indexOf(label);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="live-link"
        >
          {label}
        </a>
        {text.slice(idx + label.length)}
      </>
    );
  };

  return (
    <div
      className="modal-backdrop is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="modal-dialog">
        <div className="modal-visual">
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SvgMarkup markup={project.svg} />
          </div>
          <button
            type="button"
            ref={closeBtnRef}
            className="modal-close"
            aria-label="Fermer la fenêtre"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <div className="modal-content">
          <div className="modal-meta">
            <span className="tag">{project.category}</span>
            <span>{project.period}</span>
          </div>
          <h2 id="modalTitle" className="modal-title">
            {live ? linkify(project.title, project.title) : project.title}
          </h2>
          <p className="modal-text">
            {linkify(project.description, project.title)}
          </p>
          <div className="modal-highlights">
            <h4>Points clés &amp; réalisations</h4>
            <ul>
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="tag-list">
            {project.stack.map((s) => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>
          <div className="modal-footer">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Voir sur GitHub →
              </a>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onClose}
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
