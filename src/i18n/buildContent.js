import {
  certificationAssets,
  navHrefs,
  profileBase,
  projectAssets,
  skillLevels,
  tools as toolsStatic,
} from '../data/static.js'
import fr from './locales/fr.js'
import en from './locales/en.js'

const locales = {
  fr: fr ?? {},
  en: en ?? {},
}

const asArray = (value) => (Array.isArray(value) ? value : [])

export function buildContent(locale) {
  const lang = locale === 'en' ? 'en' : 'fr'
  const copy = locales[lang] ?? locales.fr ?? {}

  const navLinks = asArray(navHrefs).map(({ id, href }) => ({
    href,
    label: copy.nav?.[id] ?? id,
  }))

  const profile = {
    ...profileBase,
    ...(copy.profile ?? {}),
    stats: asArray(copy.profile?.stats),
    social: asArray(profileBase?.social),
  }

  const projects = asArray(projectAssets).map((asset) => ({
    ...asset,
    ...(copy.projects?.[asset.id] ?? {}),
    stack: asArray(copy.projects?.[asset.id]?.stack),
  }))

  const certifications = asArray(certificationAssets).map((asset) => ({
    ...asset,
    ...(copy.certifications?.[asset.id] ?? {}),
    skills: asArray(copy.certifications?.[asset.id]?.skills),
  }))

  const skills = asArray(skillLevels).map(({ id, level }) => ({
    name: copy.skills?.[id] ?? id,
    level,
  }))

  return {
    locale: lang,
    meta: copy.meta ?? { title: 'Portfolio', description: '' },
    ui: {
      ...(copy.ui ?? {}),
      interests: asArray(copy.ui?.interests),
    },
    profile,
    navLinks,
    projects,
    certifications,
    services: asArray(copy.services),
    processSteps: asArray(copy.processSteps),
    experience: {
      title: '',
      company: '',
      period: '',
      ...(copy.experience ?? {}),
      description: asArray(copy.experience?.description),
    },
    education: copy.education ?? { school: '', degree: '', period: '' },
    tools: asArray(toolsStatic),
    hero: {
      floatingCards: asArray(copy.hero?.floatingCards),
    },
  }
}