import { motion } from 'framer-motion'
import { FiGithub } from 'react-icons/fi'
import PageWrapper from '../components/PageWrapper'
import ProjectCard from '../components/ui/ProjectCard'
import { projects, personal } from '../data/portfolio'

export default function Projects() {
  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-900 mb-2"
        >
          Projects
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-12 h-1 bg-blue-600 rounded mb-10"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}

          {/* GitHub CTA card */}
          <motion.a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: projects.length * 0.1 }}
            className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center gap-3 text-center hover:bg-gray-100 transition-colors group"
          >
            <FiGithub size={28} className="text-gray-400 group-hover:text-gray-700 transition-colors" />
            <p className="font-medium text-gray-500 group-hover:text-gray-700 transition-colors text-sm">
              More on GitHub →
            </p>
          </motion.a>
        </div>
      </div>
    </PageWrapper>
  )
}
