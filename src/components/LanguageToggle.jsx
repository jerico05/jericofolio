import { Languages } from 'lucide-react'
import { usePortfolio } from '../i18n/LanguageContext'

export default function LanguageToggle({ className = '' }) {
  const { locale, setLocale, ui } = usePortfolio()

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-full bg-gray-100/90 border border-gray-200/80 ${className}`}
      role="group"
      aria-label={ui.switchLanguage}
    >
      <Languages size={14} className="text-gray-500 ml-2 hidden sm:block" aria-hidden />
      {['fr', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={`px-2.5 py-1.5 text-xs font-bold rounded-full uppercase transition-all ${
            locale === code
              ? 'bg-primary-600 text-white shadow-soft'
              : 'text-gray-600 hover:text-primary-600'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}