import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { PAGES } from './data/projects'

// Routeur SPA minimaliste basé sur le hash (#accueil, #parcours, …)
const RouterContext = createContext(null)

function readHashRoute() {
  const raw = (window.location.hash || '').replace(/^#/, '').trim()
  return Object.prototype.hasOwnProperty.call(PAGES, raw) ? raw : 'accueil'
}

export function RouterProvider({ children }) {
  const [page, setPage] = useState(readHashRoute)

  useEffect(() => {
    const sync = () => setPage(readHashRoute())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  const navigate = useCallback((route) => {
    const target = Object.prototype.hasOwnProperty.call(PAGES, route) ? route : 'accueil'
    const desiredHash = `#${target}`
    if (window.location.hash !== desiredHash) {
      try {
        window.history.pushState(null, '', desiredHash)
      } catch {
        window.location.hash = desiredHash
      }
    }
    setPage(target)
  }, [])

  const value = useMemo(() => ({ page, navigate }), [page, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) throw new Error('useRouter doit être utilisé dans <RouterProvider>')
  return ctx
}

// Lien interne : garde un vrai href (clic droit, nouvel onglet) mais navigue sans rechargement
export function RouteLink({ to, className, children, onClick, ...rest }) {
  const { navigate } = useRouter()
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(event) => {
        event.preventDefault()
        navigate(to)
        if (onClick) onClick(event)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
