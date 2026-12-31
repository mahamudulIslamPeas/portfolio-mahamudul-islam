import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'
import ExperienceCard from '../components/ui/ExperienceCard'
import { experiences } from '../data/portfolio'

export default function Experience() {
  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-900 mb-2"
        >
          Work Experience
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-12 h-1 bg-blue-600 rounded mb-10"
        />

        <div className="max-w-3xl">
          {/* Timeline */}
          <div className="relative border-l-2 border-gray-100 pl-0 ml-2 space-y-8">
            {experiences.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
