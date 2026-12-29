import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { UI } from './ui'

const STORAGE_KEY = 'mh_portfolio_lang'
const SUPPORTED = ['fr', 'en']

const LanguageContext = createContext(null)

// Langue initiale : choix mémorisé, sinon langue du navigateur (français → FR, autre → EN)
function detectLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED.includes(saved)) return saved
  } catch {
    // Stockage indisponible (mode privé strict)
  }
  const nav = String(window.navigator.language || 'fr').toLowerCase()
  return nav.startsWith('fr') ? 'fr' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage)

  useEffect(() => {
    document.documentElement.lang = UI[lang].htmlLang
  }, [lang])

  const setLang = useCallback((next) => {
    if (!SUPPORTED.includes(next)) return
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignoré : le choix n'est simplement pas mémorisé
    }
  }, [])

  const value = useMemo(() => ({ lang, setLang, t: UI[lang] }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang doit être utilisé dans <LanguageProvider>')
  return ctx
}
