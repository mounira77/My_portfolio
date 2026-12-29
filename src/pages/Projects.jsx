import { useMemo, useState } from 'react'
import Icon from '../components/Icons'
import ProjectCard from '../components/ProjectCard'
import { SPECIALTIES } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { useProjects } from '../i18n/useLocalizedData'
import { stripControlChars } from '../utils/security'

const ALL = 'Tous' // clé interne du filtre « tous » (le libellé affiché est traduit)

export default function Projects({ onOpenProject }) {
  const { t } = useLang()
  const projects = useProjects()
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = stripControlChars(query).slice(0, 80).toLowerCase()
    return projects.filter((project) => {
      if (category !== ALL && project.category !== category) return false
      if (!q) return true
      const haystack = [
        project.title,
        project.category,
        t.categories[project.category],
        project.summary,
        project.description,
        project.period,
        project.stack.join(' '),
      ].join(' ').toLowerCase()
      return haystack.includes(q)
    })
  }, [projects, category, query, t])

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">{t.projects.eyebrow(projects.length)}</span>
        <h1 className="page-title">{t.projects.title}</h1>
        <p className="page-subtitle">{t.projects.subtitle}</p>
      </div>

      <div className="filter-toolbar">
        <div className="filter-pills" role="group" aria-label={t.projects.filterAria}>
          {[ALL, ...SPECIALTIES].map((cat) => (
            <button
              type="button"
              key={cat}
              className={`filter-btn${cat === category ? ' is-active' : ''}`}
              aria-pressed={cat === category}
              onClick={() => setCategory(cat)}
            >
              {cat === ALL ? t.projects.all : t.categories[cat]}
            </button>
          ))}
        </div>
        <div className="search-wrap">
          <Icon name="search" size={16} className="search-icon" />
          <input
            type="search"
            className="search-input"
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.projects.searchAria}
            maxLength={80}
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="projects-grid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            {t.projects.emptyBefore}<strong>{t.projects.all}</strong>{t.projects.emptyAfter}
          </div>
        ) : (
          filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpenProject} />
          ))
        )}
      </div>
    </div>
  )
}
