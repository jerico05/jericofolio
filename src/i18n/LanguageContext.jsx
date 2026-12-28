import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  certificationAssets,
  navHrefs,
  profileBase,
  projectAssets,
  skillLevels,
  tools,
} from '../data/static'
import fr from './locales/fr'
import en from './locales/en'

const STORAGE_KEY = 'portfolio-locale'
const locales = { fr, en }

const LanguageContext = createContext(null)

function buildContent(locale) {
  const copy = locales[locale]

  const navLinks = navHrefs.map(({ id, href }) => ({
    href,
    label: copy.nav[id],
  }))

  const profile = {
    ...profileBase,
    ...copy.profile,
  }

  const projects = projectAssets.map((asset) => ({
    ...asset,
    ...copy.projects[asset.id],
  }))

  const certifications = certificationAssets.map((asset) => ({
    ...asset,
    ...copy.certifications[asset.id],
  }))

  const skills = skillLevels.map(({ id, level }) => ({
    name: copy.skills[id],
    level,
  }))

  return {
    locale,
    meta: copy.meta,
    ui: copy.ui,
    profile,
    navLinks,
    projects,
    certifications,
    services: copy.services,
    processSteps: copy.processSteps,
    experience: copy.experience,
    education: copy.education,
    tools,
    hero: copy.hero,
  }
}

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    return saved === 'en' ? 'en' : 'fr'
  })

  const setLocale = (next) => {
    const value = next === 'en' ? 'en' : 'fr'
    setLocaleState(value)
    localStorage.setItem(STORAGE_KEY, value)
  }

  const toggleLocale = () => setLocale(locale === 'fr' ? 'en' : 'fr')

  const content = useMemo(() => buildContent(locale), [locale])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = content.meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', content.meta.description)
  }, [locale, content.meta])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: content,
    }),
    [locale, content],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}