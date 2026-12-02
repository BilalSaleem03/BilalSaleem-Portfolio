'use client'

import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { SKILL_GROUPS, SOFT_SKILLS } from '@/data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="bg-[#F5F2EA] text-[#000000] py-20 sm:py-24">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header in Noman Ali "Secret Workflow" Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-display font-normal tracking-[-0.04em] leading-[1.12] text-[clamp(2rem,4.2vw,3.5rem)] text-[#000000] mb-4">
            The <span className="font-semibold">Technical Stack</span> Behind My Builds
          </h2>
          <p className="font-body text-base sm:text-[1.0625rem] leading-[1.7] text-[#535F5E]">
            Core languages, frameworks, AI pipelines, databases, and cloud tooling from production internships and full-stack projects.
          </p>
        </motion.div>

        {/* Stacked White Workflow-Style Cards */}
        <div className="space-y-6">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true, amount: 0.15 }}
              className="bg-[#FFFFFF] border border-[#D1D1D1] rounded-[24px] p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Column: Farsan Step Label + Title + Description + Check Pills */}
                <div className="lg:col-span-7">
                  <p className="font-script text-[1.75rem] leading-[1.1] tracking-[-0.03em] text-[#000000] mb-2">
                    {group.step}
                  </p>
                  <h3 className="font-display font-semibold tracking-[-0.03em] text-2xl sm:text-3xl text-[#000000] mb-3">
                    {group.title}
                  </h3>
                  <p className="font-body text-base leading-[1.7] text-[#535F5E] mb-6 max-w-[58ch]">
                    {group.description}
                  </p>

                  <ul className="flex flex-wrap gap-2.5 list-none m-0 p-0">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E4E4E4] bg-[#FFFFFF] text-sm sm:text-[0.95rem] font-medium text-[#000000]"
                      >
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#004743] text-[#FFFFFF] shrink-0"
                          aria-hidden="true"
                        >
                          <FiCheck size={12} />
                        </span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: Warm Cream #F0EDE4 Diagram Inset Panel */}
                <div className="lg:col-span-5">
                  <div className="rounded-[20px] bg-[#F0EDE4] border border-[#E4E4E4] p-6 sm:p-7">
                    <p className="font-mono-code text-xs uppercase tracking-wider text-[#616161] mb-4">
                      Key Highlights
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {group.accentNodes.map((node) => (
                        <span
                          key={node.label}
                          style={{ backgroundColor: node.bg, color: node.color }}
                          className="inline-flex items-center px-4 py-2 rounded-full font-display text-sm font-bold border border-[#000000]/10"
                        >
                          {node.label}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#D1D1D1]/70 flex items-center justify-between text-xs font-mono-code text-[#535F5E]">
                      <span>{group.items.length} core technologies</span>
                      <span className="text-[#004743] font-semibold">Production Tested</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Soft Skills Footer Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 rounded-[20px] bg-[#F0EDE4] border border-[#D1D1D1] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <p className="font-script text-2xl text-[#004743] leading-none mb-1">
              Collaboration &amp; Mindset
            </p>
            <h3 className="font-display text-lg font-bold text-[#000000]">
              Soft Skills
            </h3>
          </div>
          <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
            {SOFT_SKILLS.map((skill) => (
              <li
                key={skill}
                className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E4E4E4] text-sm font-medium text-[#000000]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
