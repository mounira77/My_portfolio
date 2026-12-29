import { useEffect, useRef, useState } from 'react'
import { NAV_ITEMS, SITE } from '../data/content'
import { useLang } from '../i18n/LanguageContext'
import { RouteLink, useRouter } from '../router'

const LANGUAGES = ['fr', 'en']

export default function Header() {
  const { page } = useRouter()
  const { lang, setLang, t } = useLang()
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
        <RouteLink to="accueil" className="brand" aria-label={`${SITE.name} — ${t.nav.accueil}`}>
          <span className="brand-mark" aria-hidden="true">MH</span>
          <span>{SITE.name}</span>
        </RouteLink>

        <nav aria-label={t.header.navAria}>
          <ul id="navMenu" ref={menuRef} className={`nav-menu${open ? ' is-open' : ''}`}>
            {NAV_ITEMS.map(({ route }) => (
              <li key={route}>
                <RouteLink
                  to={route}
                  className={`nav-link${page === route ? ' is-active' : ''}`}
                  aria-current={page === route ? 'page' : undefined}
                >
                  {t.nav[route]}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-tools">
          <div className="lang-switch" role="group" aria-label={t.header.language}>
            {LANGUAGES.map((code) => (
              <button
                type="button"
                key={code}
                lang={code}
                className={`lang-btn${lang === code ? ' is-active' : ''}`}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            ref={burgerRef}
            className={`burger-btn${open ? ' is-open' : ''}`}
            aria-label={t.header.menu}
            aria-expanded={open}
            aria-controls="navMenu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="burger-line" aria-hidden="true" />
            <span className="burger-line" aria-hidden="true" />
            <span className="burger-line" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
