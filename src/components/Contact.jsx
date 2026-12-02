'use client'

import { useState } from 'react'
import {
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiMail,
  FiPhone,
  FiMapPin,
  FiDownload,
} from 'react-icons/fi'
import { motion } from 'framer-motion'
import { PROFILE, downloadResume } from '@/data/portfolioData'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setIsSuccess(false)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => null)
        throw new Error(data?.error || 'Failed to send message')
      }

      setIsSuccess(true)
      setFormData({ name: '', email: '', message: '' })

      setTimeout(() => setIsSuccess(false), 4000)
    } catch (err) {
      setError(err.message || 'Failed to send message')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: <FiMail className="w-5 h-5" aria-hidden="true" />,
      title: 'Email',
      content: PROFILE.email,
      link: `mailto:${PROFILE.email}`,
      external: false,
    },
    {
      icon: <FiPhone className="w-5 h-5" aria-hidden="true" />,
      title: 'Phone',
      content: PROFILE.phone,
      link: PROFILE.phoneHref,
      external: false,
    },
    {
      icon: <FiMapPin className="w-5 h-5" aria-hidden="true" />,
      title: 'Location',
      content: PROFILE.location,
      link: 'https://maps.google.com/?q=Islamabad,Pakistan',
      external: true,
    },
  ]

  return (
    <section id="contact" className="bg-[#004743] text-[#FFFFFF] pt-20 sm:pt-24 pb-16">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Noman Ali High-Impact Centered CTA Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-display font-normal tracking-[-0.04em] leading-[1.11] text-[clamp(2.25rem,5vw,4.25rem)] text-[#FFFFFF] mb-4">
            Got a Big Idea? Let&apos;s Bring It to Life.
          </h2>
          <p className="font-script text-2xl sm:text-[1.9rem] text-[#F0EDE4] mb-3">
            Reach out for collaborations, engineering roles, or AI builds
          </p>
          <p className="font-body text-base text-[#F0EDE4]/80">
            I respond to inquiries within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Links, Resume Download, Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-5 space-y-4"
          >
            {contactInfo.map((info) => (
              <a
                key={info.title}
                href={info.link}
                target={info.external ? '_blank' : undefined}
                rel={info.external ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-[16px] bg-[#00312E] border border-[#F0EDE4]/20 hover:border-[#C0F864] transition-colors duration-200 group"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-[11px] bg-[#F0EDE4] text-[#004743] group-hover:bg-[#C0F864] transition-colors shrink-0">
                  {info.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-bold text-[#F0EDE4]/80">
                    {info.title}
                  </span>
                  <span className="block font-body text-sm sm:text-base text-[#FFFFFF] break-all">
                    {info.content}
                  </span>
                </span>
              </a>
            ))}

            {/* Resume Download Card */}
            <div className="p-6 rounded-[20px] bg-[#F0EDE4] text-[#000000]">
              <h3 className="font-display font-bold text-xl text-[#000000] mb-2">
                View Full Résumé
              </h3>
              <p className="font-body text-sm leading-[1.65] text-[#535F5E] mb-4">
                Download my latest CV with complete details on experience, education, skills, and projects.
              </p>
              <button
                type="button"
                onClick={downloadResume}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[11px] bg-[#004743] text-[#FFFFFF] font-display text-sm sm:text-base font-bold hover:bg-[#00312E] transition-colors duration-200 cursor-pointer"
              >
                <FiDownload size={16} aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </button>
            </div>

            {/* Availability Card (Icon + Text, not color alone) */}
            <div className="p-5 rounded-[16px] bg-[#00312E] border border-[#F0EDE4]/20">
              <div className="flex items-center gap-2.5 font-display font-bold text-base text-[#C0F864] mb-1.5">
                <FiCheckCircle size={18} aria-hidden="true" />
                <span>Status: Currently Available</span>
              </div>
              <p className="font-body text-sm text-[#F0EDE4]/85">
                Open to Full-Stack &amp; AI Engineering roles, internships, and freelance projects.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Elevated White Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[24px] bg-[#FFFFFF] text-[#000000] p-6 sm:p-8 lg:p-10">
              <h3 className="font-display font-semibold tracking-[-0.03em] text-2xl sm:text-3xl text-[#000000] mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display text-sm font-bold text-[#000000] mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-[11px] bg-[#F5F2EA] border border-[#D1D1D1] text-[#000000] placeholder:text-[#616161] focus:border-[#004743] transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display text-sm font-bold text-[#000000] mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-[11px] bg-[#F5F2EA] border border-[#D1D1D1] text-[#000000] placeholder:text-[#616161] focus:border-[#004743] transition-colors"
                    placeholder="Your email address"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-display text-sm font-bold text-[#000000] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-[11px] bg-[#F5F2EA] border border-[#D1D1D1] text-[#000000] placeholder:text-[#616161] focus:border-[#004743] transition-colors resize-y"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <div aria-live="polite" className="min-h-0">
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 p-3.5 rounded-[11px] bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B]"
                    >
                      <FiAlertCircle className="shrink-0" aria-hidden="true" />
                      <span className="text-sm font-medium">{error}</span>
                    </div>
                  )}

                  {isSuccess && (
                    <div className="flex items-center gap-2.5 p-3.5 rounded-[11px] bg-[#ECFDF5] border border-[#6EE7B7] text-[#065F46]">
                      <FiCheckCircle className="shrink-0" aria-hidden="true" />
                      <span className="text-sm font-medium">
                        Message sent successfully! I will get back to you within 24 hours.
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-[11px] bg-[#004743] text-[#FFFFFF] font-display text-base font-bold hover:bg-[#00312E] transition-colors duration-200 disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span
                        className="w-5 h-5 border-2 border-[#FFFFFF] border-t-transparent rounded-full animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : isSuccess ? (
                    <>
                      <FiCheckCircle aria-hidden="true" />
                      <span>Message Sent</span>
                    </>
                  ) : (
                    <>
                      <FiSend aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
