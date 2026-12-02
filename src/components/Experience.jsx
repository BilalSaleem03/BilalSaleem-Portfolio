'use client'

import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'
import { EXPERIENCES } from '@/data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="bg-[#004743] text-[#FFFFFF] py-20 sm:py-24">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Noman Ali 2-Column Dark-Band Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <h2 className="font-display font-medium tracking-[-0.04em] leading-[1.15] text-[clamp(2rem,4vw,3rem)] text-[#F0EDE4]">
              Work Experience &amp; Technical Leadership
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-base sm:text-[1.0625rem] leading-[1.7] text-[#F0EDE4]/85">
              Hands-on industry engineering paired with directing large-scale university tech operations.
            </p>
          </div>
        </motion.div>

        {/* Cream #F0EDE4 Experience Cards on Deep Forest Teal */}
        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-[24px] bg-[#F0EDE4] text-[#000000] p-6 sm:p-8 lg:p-10"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#D1D1D1]">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E4E4E4] text-xs font-mono-code font-semibold text-[#004743] mb-3">
                    <FiBriefcase size={13} aria-hidden="true" />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="font-display font-semibold tracking-[-0.03em] text-2xl sm:text-4xl text-[#000000]">
                    {exp.role} — {exp.company}
                  </h3>
                  <p className="font-body text-base text-[#535F5E] mt-2 max-w-[65ch]">
                    {exp.summary}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="font-display font-semibold tracking-[-0.04em] leading-none text-5xl sm:text-6xl project-index-fade select-none"
                >
                  {exp.index}
                </span>
              </div>

              {/* Metadata Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-[#D1D1D1]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-[#FFFFFF] border border-[#E4E4E4] text-[#004743]">
                    <FiCalendar size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-body text-[#616161]">Duration</p>
                    <p className="font-display font-bold text-sm sm:text-base text-[#000000]">
                      {exp.period}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-[#FFFFFF] border border-[#E4E4E4] text-[#004743]">
                    <FiMapPin size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-body text-[#616161]">Location</p>
                    <p className="font-display font-bold text-sm sm:text-base text-[#000000]">
                      {exp.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bullet Highlights in Elevated White Cards */}
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 list-none m-0 p-0">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-[14px] bg-[#FFFFFF] border border-[#E4E4E4] p-4 sm:p-5 text-sm sm:text-[0.95rem] leading-[1.65] text-[#535F5E]"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E4E4E4] text-xs font-semibold text-[#004743]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
