import Icon from "../components/Icons";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { HUB_CARDS, INFRA_ROWS, SITE } from "../data/content";
import { PROJECTS, SPECIALTIES } from "../data/projects";
import { RouteLink } from "../router";

export default function Home({ onOpenProject }) {
  const count = PROJECTS.length;
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const metaFor = (meta) =>
    meta === "skills"
      ? `${SPECIALTIES.length} domaines clés`
      : meta === "projects"
        ? `${count} réalisations`
        : meta;

  return (
    <div className="container">
      <div className="hero-grid">
        <div>
          <div className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Disponible — Bordeaux Métropole (33)
          </div>
          <h1 className="hero-title">
            MOUNIRA <span className="accent">HAMMOUDI</span>
          </h1>
          <p className="hero-lead">
            <strong>Administratrice Systèmes &amp; Réseaux</strong> avec plus de
            10 ans d'expérience en gestion de parc informatique, support
            utilisateurs N1/N2 et administration Windows Server, enrichie par
            des compétences en bases de données, développement web et outils IA.
          </p>
          <div className="hero-actions">
            <RouteLink to="projets" className="btn btn-primary">
              Découvrir mes projets
            </RouteLink>
            <RouteLink to="contact" className="btn btn-secondary">
              Me contacter
            </RouteLink>
            <a
              href={SITE.cvUrl}
              className="btn btn-secondary"
              download="CV-Mounira-Hammoudi.pdf"
            >
              Télécharger mon CV
            </a>
          </div>
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-value">+10 ans</div>
              <div className="kpi-label">Expérience Systèmes &amp; Support</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-value">{count}</div>
              <div className="kpi-label">Projets présentés</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-value">2026</div>
              <div className="kpi-label">Certifiée Google IT &amp; AI</div>
            </div>
          </div>
        </div>

        {/* Fiche synthétique style profil.infra */}
        <Reveal
          as="aside"
          className="infra-card"
          aria-label="Fiche synthétique du profil"
        >
          <div className="infra-topbar">
            <div className="infra-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="infra-filename">profil.infra</span>
          </div>
          <div className="infra-body">
            {INFRA_ROWS.map(([key, value]) => (
              <div className="infra-row" key={key}>
                <span className="infra-key">{key}</span>
                <span className="infra-val">{value}</span>
              </div>
            ))}
            <div className="infra-row">
              <span className="infra-key">email</span>
              <span className="infra-val">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Portail d'accès rapide */}
      <div className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Explorer le portfolio</h2>
            <p className="section-desc">
              Accès direct à chaque section de mon profil professionnel.
            </p>
          </div>
        </div>
        <div className="hub-grid">
          {HUB_CARDS.map((card) => (
            <Reveal
              as={RouteLink}
              to={card.route}
              className="hub-card"
              key={card.route}
            >
              <div className="hub-icon" aria-hidden="true">
                <Icon name={card.icon} />
              </div>
              <h3 className="hub-title">{card.title}</h3>
              <p className="hub-desc">{card.desc}</p>
              <span className="hub-meta">{metaFor(card.meta)}</span>
              <span className="hub-cta">
                Ouvrir la page{" "}
                <span className="hub-arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Projets mis en avant */}
      <div className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">Sélection de réalisations</h2>
            <p className="section-desc">
              Un aperçu de mes projets systèmes, support et développement web.
            </p>
          </div>
          <RouteLink to="projets" className="btn btn-ghost btn-sm">
            Voir tout ({count}) →
          </RouteLink>
        </div>
        <div className="projects-grid">
          {featured.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={onOpenProject}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
