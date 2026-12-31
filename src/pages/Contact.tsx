import { useState, useRef, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiDownload } from 'react-icons/fi'
import PageWrapper from '../components/PageWrapper'
import { personal } from '../data/portfolio'

// Replace these with your actual EmailJS keys after creating a free account at emailjs.com
const EMAILJS_SERVICE_ID = 'service_8f4jn34'
const EMAILJS_TEMPLATE_ID = 'template_0llixyf'
const EMAILJS_PUBLIC_KEY = 'YlUOJ590S1Gz1IqLMX'

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return
    setStatus('sending')
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      )
      setStatus('sent')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-900 mb-2"
        >
          Contact
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-12 h-1 bg-blue-600 rounded mb-10"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-gray-600 leading-relaxed">
              I'm open to new opportunities, collaborations, or just a chat about test automation and QA engineering. Feel free to reach out!
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50 transition-colors group"
              >
                <span className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <FiMail className="text-blue-600" size={18} />
                </span>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Email</p>
                  <p className="text-gray-700 text-sm">{personal.email}</p>
                </div>
              </a>

              <a
                href={`tel:${personal.phone}`}
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50 transition-colors group"
              >
                <span className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <FiPhone className="text-blue-600" size={18} />
                </span>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Phone</p>
                  <p className="text-gray-700 text-sm">{personal.phone}</p>
                </div>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50 transition-colors group"
              >
                <span className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <FiLinkedin className="text-blue-600" size={18} />
                </span>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">LinkedIn</p>
                  <p className="text-gray-700 text-sm">mahamudul-islam-38bba5183</p>
                </div>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50 transition-colors group"
              >
                <span className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <FiGithub className="text-blue-600" size={18} />
                </span>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">GitHub</p>
                  <p className="text-gray-700 text-sm">mahamudulIslamPeas</p>
                </div>
              </a>
            </div>

            <a
              href={personal.resume}
              download
              className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-5 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
            >
              <FiDownload /> Download Resume
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
                <input
                  type="text"
                  name="from_name"
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  type="email"
                  name="from_email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Your message..."
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  'Sending…'
                ) : status === 'sent' ? (
                  '✓ Message Sent!'
                ) : (
                  <>
                    <FiSend size={15} /> Send Message
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-sm text-red-600 text-center">
                  Something went wrong. Please try emailing directly.
                </p>
              )}
              {status === 'sent' && (
                <p className="text-sm text-green-600 text-center">
                  Thanks! I'll get back to you soon.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  )
}
