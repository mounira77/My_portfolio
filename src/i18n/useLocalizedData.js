import { useMemo } from 'react'
import * as contentFr from '../data/content'
import * as contentEn from '../data/content.en'
import { PROJECTS } from '../data/projects'
import { PROJECTS_EN } from '../data/projects.en'
import { useLang } from './LanguageContext'

// Contenu du site (parcours, compétences…) dans la langue active
export function useContent() {
  const { lang } = useLang()
  return lang === 'en' ? contentEn : contentFr
}

// Projets dans la langue active (les champs non traduits restent ceux du français)
export function useProjects() {
  const { lang } = useLang()
  return useMemo(
    () => (lang === 'en' ? PROJECTS.map((p) => ({ ...p, ...PROJECTS_EN[p.id] })) : PROJECTS),
    [lang],
  )
}

// Adresse du CV selon la langue (voir SITE.cvUrlEn dans data/content.js)
export function cvHref(site, lang) {
  return lang === 'en' ? site.cvUrlEn : site.cvUrl
}
