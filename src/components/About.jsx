'use client'

import { motion } from 'framer-motion'
import { FiBookOpen, FiMapPin, FiGlobe } from 'react-icons/fi'
import { PROFILE } from '@/data/portfolioData'

export default function About() {
  const details = [
    {
      icon: <FiBookOpen className="w-5 h-5" aria-hidden="true" />,
      title: 'Education',
      lines: [
        PROFILE.degree,
        `${PROFILE.university} · ${PROFILE.cgpa} CGPA`,
        PROFILE.graduationPeriod,
      ],
    },
    {
      icon: <FiMapPin className="w-5 h-5" aria-hidden="true" />,
      title: 'Direct Contact',
      lines: [
        PROFILE.email,
        PROFILE.phone,
        PROFILE.location,
      ],
    },
    {
      icon: <FiGlobe className="w-5 h-5" aria-hidden="true" />,
      title: 'Languages',
      lines: [
        'English — Professional',
        'Urdu — Native',
      ],
    },
  ]

  return (
    <section id="about" className="bg-[#F5F2EA] text-[#000000] py-20 sm:py-24">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Split inspired by Noman Ali About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <p className="font-script text-2xl sm:text-[1.85rem] text-[#004743] mb-2">
              About Me
            </p>
            <h2 className="font-display font-normal tracking-[-0.04em] leading-[1.11] text-[clamp(2rem,4.2vw,3.75rem)] text-[#000000] mb-6">
              Engineering <span className="font-semibold text-[#004743]">reliable systems</span> from backend to AI.
            </h2>

            <div className="space-y-4 font-body text-base sm:text-[1.0625rem] leading-[1.75] text-[#535F5E] max-w-[60ch]">
              {PROFILE.summaryParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Education / Contact / Languages Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-8">
              {details.map((card, idx) => (
                <div
                  key={card.title}
                  className={`bg-[#FFFFFF] border border-[#D1D1D1] rounded-[20px] p-5 ${
                    idx === 1 ? 'sm:col-span-5' : idx === 0 ? 'sm:col-span-4' : 'sm:col-span-3'
                  }`}
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-[#F0EDE4] text-[#004743] mb-3.5">
                    {card.icon}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#000000] mb-1.5">
                    {card.title}
                  </h3>
                  <ul className="space-y-1 text-[13px] sm:text-sm text-[#535F5E] list-none m-0 p-0 [overflow-wrap:anywhere]">
                    {card.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Cutout Portrait Frame + Noman Ali Decorative Curved Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Subtle hand-drawn style curved arrow pointing toward text */}
              <svg
                aria-hidden="true"
                viewBox="0 0 96 64"
                className="hidden lg:block absolute -left-14 top-8 w-20 h-14 text-[#004743]"
                fill="none"
              >
                <path
                  d="M84 48C56 44 36 30 14 14M14 14L27 12M14 14L18 27"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="rounded-[24px] bg-[#F0EDE4] border border-[#D1D1D1] p-3">
                <div className="aspect-[4/4.3] w-full overflow-hidden rounded-[18px] bg-[#004743]">
                  <img
                    src="/images/bilal-profile.jpg"
                    alt="Portrait of Muhammad Bilal Saleem"
                    className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="pt-3 pb-1 px-2 flex items-center justify-between gap-2 text-xs font-mono-code text-[#535F5E]">
                  <span>{PROFILE.location}</span>
                  <span className="text-[#004743] font-semibold">Class of 2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
