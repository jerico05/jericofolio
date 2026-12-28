import { Heart, Mail, Phone, MapPin, Building2, Globe2, Clock } from 'lucide-react'
import { usePortfolio } from '../i18n/LanguageContext'
import SocialLinks from './SocialLinks'

function InfoRow({ icon: Icon, label, children }) {
  return (
    <li className="flex gap-3">
      <div className="w-8 h-8 shrink-0 rounded-lg bg-gray-800 flex items-center justify-center">
        <Icon size={14} className="text-primary-400" aria-hidden />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{label}</p>
        <div className="text-sm text-gray-300 leading-snug">{children}</div>
      </div>
    </li>
  )
}

export default function Footer() {
  const { profile, navLinks, ui } = usePortfolio()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="section-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                {profile.initials}
              </div>
              <span className="font-bold text-white">{profile.fullName}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">{profile.footerTagline}</p>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3">{ui.footerFollow}</p>
              <SocialLinks variant="dark" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-white mb-4">{ui.footerQuickLinks}</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-semibold text-white mb-4">{ui.footerLocation}</h4>
            <ul className="space-y-4">
              <InfoRow icon={MapPin} label={ui.labelAddress}>
                {profile.address}
              </InfoRow>
              <InfoRow icon={Building2} label={ui.labelCity}>
                {profile.city}
              </InfoRow>
              <InfoRow icon={Globe2} label={ui.labelCountry}>
                {profile.country}
              </InfoRow>
              <InfoRow icon={Clock} label={ui.labelTimezone}>
                {profile.timezone}
              </InfoRow>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-semibold text-white mb-4">{ui.footerContact}</h4>
            <ul className="space-y-4">
              <InfoRow icon={Mail} label={ui.labelEmail}>
                <a href={`mailto:${profile.email}`} className="hover:text-primary-400 transition-colors break-all">
                  {profile.email}
                </a>
              </InfoRow>
              <InfoRow icon={Phone} label={ui.labelPhone}>
                <a href="tel:+22871302567" className="hover:text-primary-400 transition-colors">
                  {profile.phone}
                </a>
              </InfoRow>
              <InfoRow icon={MapPin} label={ui.labelCity}>
                {profile.location}
              </InfoRow>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 text-center sm:text-left">
            © {currentYear} {profile.fullName}. {ui.rights}
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            {ui.designedBy} <Heart size={14} className="text-primary-500 fill-primary-500" /> {ui.designedByAuthor}
          </p>
        </div>
      </div>
    </footer>
  )
}