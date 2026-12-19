import { useCallback, useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import ProjectModal from './components/ProjectModal'
import RouteProgress from './components/RouteProgress'
import { SITE } from './data/content'
import { PAGES, PROJECTS } from './data/projects'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Journey from './pages/Journey'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import { RouterProvider, useRouter } from './router'

function Pages({ onOpenProject }) {
  const { page } = useRouter()

  // Titre du document + retour en haut à chaque changement de page
  useEffect(() => {
    document.title = page === 'accueil' ? SITE.baseTitle : `${PAGES[page]} — ${SITE.name}`
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }, [page])

  return (
    <main id="mainContent">
      <section className="page-view is-active" key={page} aria-label={PAGES[page]}>
        {page === 'accueil' && <Home onOpenProject={onOpenProject} />}
        {page === 'parcours' && <Journey />}
        {page === 'competences' && <Skills />}
        {page === 'projets' && <Projects onOpenProject={onOpenProject} />}
        {page === 'contact' && <Contact />}
      </section>
    </main>
  )
}

export default function App() {
  const [openProjectId, setOpenProjectId] = useState(null)
  const closeProject = useCallback(() => setOpenProjectId(null), [])
  const project = PROJECTS.find((p) => p.id === openProjectId) || null

  return (
    <RouterProvider>
      <a
        href="#mainContent"
        className="skip-link"
        onClick={(event) => {
          // Évite que le hash #mainContent soit interprété comme une route
          event.preventDefault()
          const main = document.getElementById('mainContent')
          main?.setAttribute('tabindex', '-1')
          main?.focus()
        }}
      >
        Aller au contenu principal
      </a>
      <RouteProgress />
      <Header />
      <Pages onOpenProject={setOpenProjectId} />
      <ProjectModal project={project} onClose={closeProject} />
      <Footer />
    </RouterProvider>
  )
}
