import { motion } from 'framer-motion'
import { FiMapPin, FiMail, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi'
import PageWrapper from '../components/PageWrapper'
import { personal, education, certifications } from '../data/portfolio'

export default function About() {
  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-900 mb-2"
        >
          About Me
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-12 h-1 bg-blue-600 rounded mb-10"
        />

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Photo + contact */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center lg:items-start gap-6"
          >
            <img
              src={personal.photo}
              alt="Mahamudul Islam"
              className="w-48 h-48 rounded-2xl object-cover shadow-md border border-gray-100"
            />
            <div className="space-y-3 w-full">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FiMapPin className="text-blue-500 shrink-0" />
                {personal.location}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FiMail className="text-blue-500 shrink-0" />
                <a href={`mailto:${personal.email}`} className="hover:text-blue-600 transition-colors">
                  {personal.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FiPhone className="text-blue-500 shrink-0" />
                <a href={`tel:${personal.phone}`} className="hover:text-blue-600 transition-colors">
                  {personal.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FiGithub className="text-blue-500 shrink-0" />
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors"
                >
                  mahamudulIslamPeas
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <FiLinkedin className="text-blue-500 shrink-0" />
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </motion.div>

          {/* Bio + Education + Certifications */}
          <div className="lg:col-span-2 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Who I Am</h2>
              <p className="text-gray-600 leading-relaxed">{personal.about}</p>
              <p className="text-gray-600 leading-relaxed mt-3">
                I specialize in building robust test automation frameworks from scratch, integrating them into CI/CD pipelines, and ensuring product quality across web, mobile, and API layers. I enjoy mentoring junior engineers and have recently expanded into AI-assisted development tools.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Education</h2>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="border-l-2 border-blue-100 pl-4">
                    <p className="font-medium text-gray-900 text-sm">{edu.institution}</p>
                    <p className="text-gray-600 text-sm">{edu.degree}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{edu.period}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Certifications & Training</h2>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100"
                  >
                    <span className="text-blue-500 mt-0.5 shrink-0 text-lg">🎓</span>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{cert.title}</p>
                      <p className="text-gray-400 text-xs">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
