import Icon from '../components/Icons'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { SITE } from '../data/content'
import { SPECIALTIES } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { cvHref, useContent, useProjects } from '../i18n/useLocalizedData'
import { RouteLink } from '../router'

export default function Home({ onOpenProject }) {
  const { lang, t } = useLang()
  const { HUB_CARDS, INFRA_ROWS } = useContent()
  const projects = useProjects()

  const count = projects.length
  const featured = projects.filter((p) => p.featured).slice(0, 3)
  const metaFor = (meta) =>
    meta === 'skills' ? t.home.metaSkills(SPECIALTIES.length) : meta === 'projects' ? t.home.metaProjects(count) : meta

  return (
    <div className="container">
      <div className="hero-grid">
        <div>
          <div className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            {t.home.eyebrow}
          </div>
          <h1 className="hero-title">
            MOUNIRA <span className="accent">HAMMOUDI</span>
          </h1>
          <p className="hero-lead">
            <strong>{t.home.leadStrong}</strong>
            {t.home.leadRest}
          </p>
          <div className="hero-actions">
            <RouteLink to="projets" className="btn btn-primary">{t.home.ctaProjects}</RouteLink>
            <RouteLink to="contact" className="btn btn-secondary">{t.home.ctaContact}</RouteLink>
            <a href={cvHref(SITE, lang)} className="btn btn-secondary" download="CV-Mounira-Hammoudi.pdf">
              {t.home.ctaCv}
            </a>
          </div>
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-value">{t.home.kpiYears}</div>
              <div className="kpi-label">{t.home.kpiYearsLabel}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-value">{count}</div>
              <div className="kpi-label">{t.home.kpiProjectsLabel}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-value">2026</div>
              <div className="kpi-label">{t.home.kpiCert}</div>
            </div>
          </div>
        </div>

        {/* Fiche synthétique style profil.infra */}
        <Reveal as="aside" className="infra-card" aria-label={t.home.infraAria}>
          <div className="infra-topbar">
            <div className="infra-dots" aria-hidden="true"><span /><span /><span /></div>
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
              <span className="infra-val"><a href={`mailto:${SITE.email}`}>{SITE.email}</a></span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Portail d'accès rapide */}
      <div className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">{t.home.exploreTitle}</h2>
            <p className="section-desc">{t.home.exploreDesc}</p>
          </div>
        </div>
        <div className="hub-grid">
          {HUB_CARDS.map((card) => (
            <Reveal as={RouteLink} to={card.route} className="hub-card" key={card.route}>
              <div className="hub-icon" aria-hidden="true"><Icon name={card.icon} /></div>
              <h3 className="hub-title">{card.title}</h3>
              <p className="hub-desc">{card.desc}</p>
              <span className="hub-meta">{metaFor(card.meta)}</span>
              <span className="hub-cta">{t.home.openPage} <span className="hub-arrow" aria-hidden="true">→</span></span>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Projets mis en avant */}
      <div className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">{t.home.featuredTitle}</h2>
            <p className="section-desc">{t.home.featuredDesc}</p>
          </div>
          <RouteLink to="projets" className="btn btn-ghost btn-sm">{t.home.viewAll(count)}</RouteLink>
        </div>
        <div className="projects-grid">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpenProject} />
          ))}
        </div>
      </div>
    </div>
  )
}
