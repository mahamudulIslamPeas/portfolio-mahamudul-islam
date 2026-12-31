import { motion } from 'framer-motion'
import type { Experience } from '../../data/portfolio'

interface Props {
  exp: Experience
  index: number
}

export default function ExperienceCard({ exp, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="relative pl-10"
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 ${
          exp.current
            ? 'bg-blue-600 border-blue-600'
            : 'bg-white border-gray-300'
        }`}
      />

      <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
          <h3 className="font-semibold text-gray-900">{exp.role}</h3>
          <span
            className={`text-xs font-medium px-2.5 py-0.5 rounded-full w-fit ${
              exp.current
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-gray-50 text-gray-500 border border-gray-200'
            }`}
          >
            {exp.current ? 'Current' : exp.period.split('–')[1]?.trim() ?? exp.period}
          </span>
        </div>
        <p className="text-blue-600 font-medium text-sm">{exp.company}</p>
        <p className="text-xs text-gray-400 mb-3">{exp.location} · {exp.period}</p>
        <ul className="space-y-1">
          {exp.bullets.map((b, i) => (
            <li key={i} className="text-sm text-gray-600 flex gap-2">
              <span className="text-blue-400 mt-0.5 shrink-0">▸</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
