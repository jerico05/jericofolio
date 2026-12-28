import { motion } from 'framer-motion'
import { Award, ArrowUpRight, GraduationCap } from 'lucide-react'
import { SiCoursera } from 'react-icons/si'
import { useLanguage } from '../i18n/LanguageContext'

export default function Certifications() {
  const { t } = useLanguage()
  const { certifications, ui } = t

  const typeLabels = {
    specialization: ui.certTypeSpecialization,
    course: ui.certTypeCourse,
  }

  return (
    <section id="certifications" className="py-24 bg-gray-50/50">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="section-title">{ui.certTitle}</p>
            <h2 className="section-heading">{ui.certHeading}</h2>
            <p className="text-gray-500 mt-3 max-w-xl">{ui.certIntro}</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <SiCoursera className="w-5 h-5 text-primary-600" aria-hidden />
            <span>{ui.courseraPlatform}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-card hover:border-primary-200 hover:shadow-glow transition-all duration-300 overflow-hidden"
            >
              <div className="h-1.5 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400" />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-300">
                    {cert.type === 'specialization' ? (
                      <GraduationCap
                        size={22}
                        className="text-primary-600 group-hover:text-white transition-colors"
                      />
                    ) : (
                      <Award size={22} className="text-primary-600 group-hover:text-white transition-colors" />
                    )}
                  </div>
                  <span className="shrink-0 px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase rounded-full bg-primary-50 text-primary-700">
                    {typeLabels[cert.type]}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2 group-hover:text-primary-700 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-primary-600 font-medium mb-1">{cert.issuer}</p>
                <p className="text-xs text-gray-400 mb-4">{cert.date}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-gray-50 text-gray-600 text-xs font-medium rounded-full border border-gray-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:gap-3 transition-all"
                >
                  {ui.viewCertificate}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}