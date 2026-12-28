import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { buildContent } from './buildContent.js'
import { normalizeContent } from './defaults.js'

const STORAGE_KEY = 'portfolio-locale'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
      return saved === 'en' ? 'en' : 'fr'
    } catch {
      return 'fr'
    }
  })

  const setLocale = useCallback((next) => {
    const value = next === 'en' ? 'en' : 'fr'
    setLocaleState(value)
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* ignore */
    }
  }, [])

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => {
      const value = current === 'fr' ? 'en' : 'fr'
      try {
        localStorage.setItem(STORAGE_KEY, value)
      } catch {
        /* ignore */
      }
      return value
    })
  }, [])

  const content = useMemo(() => {
    try {
      return normalizeContent(buildContent(locale))
    } catch (error) {
      console.error('[i18n] buildContent failed:', error)
      return normalizeContent(null)
    }
  }, [locale])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = content.meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', content.meta.description)
  }, [locale, content.meta.title, content.meta.description])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: content,
    }),
    [locale, content, setLocale, toggleLocale],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function usePortfolio() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used within LanguageProvider')
  }
  return {
    locale: ctx.locale,
    setLocale: ctx.setLocale,
    toggleLocale: ctx.toggleLocale,
    ...normalizeContent(ctx.t),
  }
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return {
    ...ctx,
    t: normalizeContent(ctx.t),
  }
}