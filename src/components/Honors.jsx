'use client'

import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { HONORS } from '@/data/portfolioData'

export default function Honors() {
  return (
    <section id="honors" className="bg-[#F5F2EA] text-[#000000] py-20 sm:py-24">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Noman Ali Testimonials-Inspired Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-display font-normal tracking-[-0.04em] leading-[1.12] text-[clamp(2rem,4.2vw,3.5rem)] text-[#000000] mb-4">
            Honors &amp; <span className="font-semibold text-[#07AE4C]">Leadership</span> Highlights
          </h2>
          <p className="font-body text-base sm:text-[1.0625rem] leading-[1.7] text-[#535F5E]">
            Academic standing, IEEE society leadership, hackathon builds, and production engineering impact.
          </p>
        </motion.div>

        {/* Noman Ali Outer Cream Frame + Inner White Elevated Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HONORS.map((honor, idx) => (
            <motion.article
              key={honor.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-[20px] bg-[#F0EDE4] border border-[#E4E4E4] p-5 sm:p-6 flex flex-col justify-between"
            >
              {/* Outer Card Header */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#004743] text-[#FFFFFF] shrink-0">
                    <FiAward size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#000000]">
                    {honor.category}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E4E4E4] font-mono-code text-xs font-semibold text-[#004743] shrink-0">
                  {honor.metric}
                </span>
              </div>

              {/* Inner Elevated White Quote/Detail Box */}
              <div className="rounded-[14px] bg-[#FFFFFF] border border-[#E4E4E4]/80 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex-1">
                <p className="font-body text-sm sm:text-base leading-[1.7] text-[#535F5E]">
                  {honor.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
