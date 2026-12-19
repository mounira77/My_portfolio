import { useEffect, useRef, useState } from 'react'
import { NAV_ITEMS, SITE } from '../data/content'
import { RouteLink, useRouter } from '../router'

export default function Header() {
  const { page } = useRouter()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const burgerRef = useRef(null)

  // Ferme le menu mobile à chaque changement de page
  useEffect(() => setOpen(false), [page])

  // Échap et clic extérieur ferment le menu
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    const onClick = (event) => {
      if (!menuRef.current?.contains(event.target) && !burgerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [open])

  return (
    <header className="header">
      <div className="container header-inner">
        <RouteLink to="accueil" className="brand" aria-label={`${SITE.name} — Accueil`}>
          <span className="brand-mark" aria-hidden="true">MH</span>
          <span>{SITE.name}</span>
        </RouteLink>

        <button
          type="button"
          ref={burgerRef}
          className={`burger-btn${open ? ' is-open' : ''}`}
          aria-label="Ouvrir le menu de navigation"
          aria-expanded={open}
          aria-controls="navMenu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger-line" aria-hidden="true" />
          <span className="burger-line" aria-hidden="true" />
          <span className="burger-line" aria-hidden="true" />
        </button>

        <nav aria-label="Navigation principale">
          <ul id="navMenu" ref={menuRef} className={`nav-menu${open ? ' is-open' : ''}`}>
            {NAV_ITEMS.map(({ route, label }) => (
              <li key={route}>
                <RouteLink
                  to={route}
                  className={`nav-link${page === route ? ' is-active' : ''}`}
                  aria-current={page === route ? 'page' : undefined}
                >
                  {label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
