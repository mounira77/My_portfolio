import { SITE } from "../data/content";

export default function Footer() {
  const scrollTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
        </p>
        <div className="footer-links">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">
            CV (PDF)
          </a>
          <button
            type="button"
            className="back-to-top"
            aria-label="Revenir en haut de la page"
            onClick={scrollTop}
          >
            ↑ Haut
          </button>
        </div>
      </div>
    </footer>
  );
}
