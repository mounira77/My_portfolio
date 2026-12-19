import { useMemo, useState } from 'react'
import Icon from '../components/Icons'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS, SPECIALTIES } from '../data/projects'
import { stripControlChars } from '../utils/security'

export default function Projects({ onOpenProject }) {
  const [category, setCategory] = useState('Tous')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = stripControlChars(query).slice(0, 80).toLowerCase()
    return PROJECTS.filter((project) => {
      if (category !== 'Tous' && project.category !== category) return false
      if (!q) return true
      const haystack = [
        project.title, project.category, project.summary, project.description, project.period, project.stack.join(' '),
      ].join(' ').toLowerCase()
      return haystack.includes(q)
    })
  }, [category, query])

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">{PROJECTS.length} réalisations</span>
        <h1 className="page-title">Mes projets &amp; réalisations</h1>
        <p className="page-subtitle">
          Filtrez par domaine ou recherchez un mot-clé (Active Directory, SQL, React, Oriental Sweets…) pour explorer les détails techniques de chaque projet.
        </p>
      </div>

      <div className="filter-toolbar">
        <div className="filter-pills" role="group" aria-label="Filtrer les projets par catégorie">
          {['Tous', ...SPECIALTIES].map((cat) => (
            <button
              type="button"
              key={cat}
              className={`filter-btn${cat === category ? ' is-active' : ''}`}
              aria-pressed={cat === category}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="search-wrap">
          <Icon name="search" size={16} className="search-icon" />
          <input
            type="search"
            className="search-input"
            placeholder="Rechercher un projet ou outil..."
            aria-label="Rechercher un projet"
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
            Aucun projet ne correspond à votre recherche. Essayez un autre mot-clé ou sélectionnez <strong>Tous</strong>.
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
