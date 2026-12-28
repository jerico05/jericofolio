import { Github, Linkedin } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const iconMap = {
  github: Github,
  linkedin: Linkedin,
}

export default function SocialLinks({ className = '', iconSize = 18, variant = 'dark' }) {
  const { t } = useLanguage()
  const { profile } = t

  const base =
    variant === 'dark'
      ? 'w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center text-gray-300 hover:bg-primary-600 hover:text-white transition-all duration-300 hover:-translate-y-0.5'
      : 'w-11 h-11 bg-white/80 backdrop-blur border border-gray-200/80 rounded-xl flex items-center justify-center text-gray-600 hover:border-primary-300 hover:text-primary-600 hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5'

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {profile.social.map(({ name, url, icon }) => {
        const Icon = iconMap[icon]
        if (!Icon) return null
        return (
          <a
            key={icon}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={base}
            aria-label={name}
          >
            <Icon size={iconSize} />
          </a>
        )
      })}
    </div>
  )
}