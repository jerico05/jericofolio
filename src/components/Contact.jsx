import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, MapPin, Send } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import SocialLinks from './SocialLinks'

export default function Contact() {
  const { t } = useLanguage()
  const { profile, ui } = t
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${ui.mailSubject} - ${form.name}`)
    const body = encodeURIComponent(
      `${ui.mailNameLabel}: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-24">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-title">{ui.contactTitle}</p>
            <h2 className="section-heading mb-4">{ui.contactHeading}</h2>
            <p className="text-gray-500 mb-8 max-w-md">{ui.contactIntro}</p>

            <a href="#contact" className="btn-primary mb-10">
              {ui.contactMe}
              <ArrowUpRight size={18} />
            </a>

            <SocialLinks variant="light" className="mb-8" />

            <div className="space-y-4">
              {[
                { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
                { icon: Phone, label: profile.phone, href: 'tel:+22871302567' },
                { icon: MapPin, label: profile.location, href: null },
              ].map(({ icon: Icon, label, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                    <Icon size={18} className="text-primary-600" />
                  </div>
                  {href ? (
                    <a href={href} className="text-gray-700 hover:text-primary-600 transition-colors">
                      {label}
                    </a>
                  ) : (
                    <span className="text-gray-700">{label}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 opacity-20 hidden lg:block">
              <motion.div
                animate={{ rotate: [0, 10, 0], y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Send size={128} className="text-primary-400" />
              </motion.div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-card border border-gray-100">
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {ui.formName}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    placeholder={ui.formNamePlaceholder}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {ui.formEmail}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    placeholder={ui.formEmailPlaceholder}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {ui.formMessage}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                    placeholder={ui.formMessagePlaceholder}
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  {submitted ? ui.formRedirecting : ui.formSubmit}
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}