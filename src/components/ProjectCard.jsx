import { useLang } from '../i18n/LanguageContext'
import { sanitizeUrl } from '../utils/security'
import Reveal from './Reveal'
import SvgMarkup from './SvgMarkup'

export default function ProjectCard({ project, onOpen }) {
  const { t } = useLang()
  const github = sanitizeUrl(project.githubUrl)

  return (
    <Reveal as="article" className="project-card">
      <div className="project-visual">
        <span className="project-cat-badge">{t.categories[project.category] || project.category}</span>
        <SvgMarkup markup={project.svg} />
      </div>
      <div className="project-body">
        <div className="project-period">{project.period}</div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="tag-list">
          {project.stack.map((item) => (
            <span className="tag" key={item}>{item}</span>
          ))}
        </div>
        <div className="project-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpen(project.id)}>
            {t.projects.details}
          </button>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
              {t.projects.github}
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
