'use client'

import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi'
import { PROFILE, PROJECTS } from '@/data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" className="bg-[#004743] text-[#FFFFFF] py-20 sm:py-24">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Noman Ali 2-Column Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <h2 className="font-display font-medium tracking-[-0.04em] leading-[1.15] text-[clamp(2rem,4.2vw,3rem)] text-[#F0EDE4]">
              Showcasing Projects That Drive Results
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-base sm:text-[1.0625rem] leading-[1.7] text-[#F0EDE4]/85">
              Full-stack platforms, real-time collaborative applications, and agentic AI workflows engineered from architecture to deployment.
            </p>
          </div>
        </motion.div>

        {/* Stacked Warm-Cream #F0EDE4 Case Study Cards */}
        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              viewport={{ once: true, amount: 0.12 }}
              className="rounded-[24px] bg-[#F0EDE4] text-[#000000] p-6 sm:p-8 lg:p-10"
            >
              {/* Top Row: Icon + Title on Left, Gradient Index Number on Right */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#D1D1D1]">
                <div className="min-w-0">
                  <div className="flex items-center gap-3.5 mb-3">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] bg-[#004743] text-[#FFFFFF] shrink-0">
                      <FiCode size={20} aria-hidden="true" />
                    </span>
                    <h3 className="font-display font-semibold tracking-[-0.03em] leading-[1.15] text-2xl sm:text-3xl lg:text-[2.5rem] text-[#000000]">
                      {project.title}
                    </h3>
                  </div>
                  <p className="font-body text-base leading-[1.7] text-[#535F5E] max-w-[70ch]">
                    {project.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="font-display font-semibold tracking-[-0.04em] leading-none text-5xl sm:text-6xl project-index-fade shrink-0 select-none"
                >
                  {project.index}
                </span>
              </div>

              {/* 4-Column Metadata Strip (Noman Ali Case Study Style) */}
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-b border-[#D1D1D1] m-0">
                <div>
                  <dt className="font-body text-xs sm:text-sm text-[#616161] mb-1">
                    Product Niche
                  </dt>
                  <dd className="font-display font-bold text-sm sm:text-base text-[#000000] m-0">
                    {project.niche}
                  </dd>
                </div>
                <div>
                  <dt className="font-body text-xs sm:text-sm text-[#616161] mb-1">
                    Primary Stack
                  </dt>
                  <dd className="font-display font-bold text-sm sm:text-base text-[#000000] m-0">
                    {project.stackLabel}
                  </dd>
                </div>
                <div>
                  <dt className="font-body text-xs sm:text-sm text-[#616161] mb-1">
                    Architecture
                  </dt>
                  <dd className="font-display font-bold text-sm sm:text-base text-[#000000] m-0">
                    {project.architecture}
                  </dd>
                </div>
                <div>
                  <dt className="font-body text-xs sm:text-sm text-[#616161] mb-1">
                    Delivery
                  </dt>
                  <dd className="font-display font-bold text-sm sm:text-base text-[#000000] m-0">
                    {project.availability}
                  </dd>
                </div>
              </dl>

              {/* 2x2 Grid of White Feature Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {project.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[14px] bg-[#FFFFFF] border border-[#E4E4E4] p-4 sm:p-5"
                  >
                    <h4 className="font-display font-bold text-base text-[#000000] mb-1">
                      {item.title}
                    </h4>
                    <p className="font-body text-sm leading-[1.6] text-[#535F5E]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technologies & Action Buttons */}
              <div className="mt-6 pt-6 border-t border-[#D1D1D1] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E4E4E4] text-xs font-semibold text-[#004743]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[11px] bg-[#004743] text-[#FFFFFF] font-display text-sm font-bold hover:bg-[#00312E] transition-colors duration-200"
                  >
                    <FiGithub size={16} aria-hidden="true" />
                    <span>Code Base</span>
                  </a>

                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[11px] border border-[#004743] text-[#004743] font-display text-sm font-bold hover:bg-[#004743] hover:text-[#FFFFFF] transition-colors duration-200"
                    >
                      <FiExternalLink size={16} aria-hidden="true" />
                      <span>Go Live</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Centered Outlined CTA ("See More" Noman Ali Pattern) */}
        <div className="mt-12 text-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-[11px] border border-[#F0EDE4] text-[#FFFFFF] font-display text-base font-bold hover:bg-[#C9D3D2] hover:text-[#004743] hover:border-[#C9D3D2] transition-colors duration-200"
          >
            <FiGithub size={18} aria-hidden="true" />
            <span>See More on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}
