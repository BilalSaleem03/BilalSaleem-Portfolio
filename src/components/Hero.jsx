'use client'

import { FiGithub, FiLinkedin, FiMail, FiPhone, FiDownload, FiArrowDown } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { PROFILE, downloadResume } from '@/data/portfolioData'

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const socialLinks = [
    {
      icon: <FiGithub size={18} aria-hidden="true" />,
      href: PROFILE.githubUrl,
      label: 'GitHub profile',
      external: true,
    },
    {
      icon: <FiLinkedin size={18} aria-hidden="true" />,
      href: PROFILE.linkedinUrl,
      label: 'LinkedIn profile',
      external: true,
    },
    {
      icon: <FiMail size={18} aria-hidden="true" />,
      href: `mailto:${PROFILE.email}`,
      label: `Email ${PROFILE.email}`,
      external: false,
    },
    {
      icon: <FiPhone size={18} aria-hidden="true" />,
      href: PROFILE.phoneHref,
      label: `Call ${PROFILE.phone}`,
      external: false,
    },
  ]

  const proofPoints = [
    { index: '01', label: 'Full-Stack & AI Systems' },
    { index: '02', label: '3.90 CGPA · Top 3 Rank' },
    { index: '03', label: 'Splenify, CitrusBits & IEEE CS CUI' },
  ]

  return (
    <section
      id="home"
      className="bg-[#004743] text-[#FFFFFF] py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trace Developer 2-Column Hero Split with Noman Ali Palette */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, 3-line H1, Intro, CTAs, Socials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 min-w-0"
          >
            <p className="font-mono-code text-xs sm:text-[0.75rem] uppercase tracking-[0.09em] text-[#F0EDE4]/80 mb-5">
              {PROFILE.name.toUpperCase()} / {PROFILE.role.toUpperCase()}
            </p>

            <h1 className="font-display font-semibold tracking-[-0.04em] leading-[1.08] text-[clamp(2.4rem,5.2vw,4.75rem)] text-[#FFFFFF] mb-6">
              <span className="block">Scalable backends.</span>
              <span className="block text-[#C0F864]">Intelligent AI.</span>
              <span className="block">Clean interfaces.</span>
            </h1>

            <p className="font-body text-base sm:text-[1.08rem] leading-[1.75] text-[#F0EDE4]/90 max-w-[50ch] mb-7">
              Computer Science undergraduate at {PROFILE.university} ({PROFILE.cgpa} CGPA)
              specializing in full-stack web development, Nest.js &amp; MERN architectures,
              and LangGraph/RAG automation.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-4 min-h-[47px] px-5 py-3 rounded-[11px] bg-[#FFFFFF] text-[#000000] font-display text-sm sm:text-base font-bold hover:bg-[#F0EDE4] transition-colors duration-200 cursor-pointer"
              >
                <span>Explore the projects</span>
                <FiArrowDown size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={downloadResume}
                className="inline-flex items-center justify-center gap-3 min-h-[47px] px-5 py-3 rounded-[11px] border border-[#F0EDE4]/45 text-[#FFFFFF] font-display text-sm sm:text-base font-bold hover:bg-[#C9D3D2] hover:text-[#004743] hover:border-[#C9D3D2] transition-colors duration-200 cursor-pointer"
              >
                <FiDownload size={16} aria-hidden="true" />
                <span>Download Résumé</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded-[10px] border border-[#F0EDE4]/30 text-[#F0EDE4] hover:bg-[#FFFFFF] hover:text-[#004743] hover:border-[#FFFFFF] transition-colors duration-200"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Trace Developer JSON Profile Editor Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 min-w-0"
          >
            <aside
              aria-label="Developer profile summary"
              className="rounded-[11px] border border-[#F0EDE4]/20 bg-[#00312E] shadow-[0_20px_35px_rgba(0,22,20,0.35)] overflow-hidden"
            >
              {/* Editor Header */}
              <div className="flex items-center gap-2 px-4 py-3.5 border-b border-[#F0EDE4]/15">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F0EDE4]/35" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#C0F864]/75" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#6BD6F7]/75" aria-hidden="true" />
                <span className="ml-auto font-mono-code text-xs text-[#F0EDE4]/70">
                  about-me.json
                </span>
              </div>

              {/* Editor Body */}
              <div className="px-5 py-6 overflow-x-auto">
                <pre className="font-mono-code text-[0.8rem] sm:text-[0.84rem] leading-[1.95] text-[#F0EDE4] m-0">
                  <code>
                    {'{\n'}
                    {'  '}
                    <span className="text-[#6BD6F7]">&quot;name&quot;</span>
                    {': '}
                    <span className="text-[#C0F864]">&quot;Muhammad Bilal Saleem&quot;</span>
                    {',\n'}
                    {'  '}
                    <span className="text-[#6BD6F7]">&quot;role&quot;</span>
                    {': '}
                    <span className="text-[#C0F864]">&quot;Full Stack &amp; AI Engineer&quot;</span>
                    {',\n'}
                    {'  '}
                    <span className="text-[#6BD6F7]">&quot;degree&quot;</span>
                    {': '}
                    <span className="text-[#C0F864]">&quot;BS CS · COMSATS (3.90 CGPA)&quot;</span>
                    {',\n'}
                    {'  '}
                    <span className="text-[#6BD6F7]">&quot;focus&quot;</span>
                    {': [\n'}
                    {'    '}
                    <span className="text-[#C0F864]">&quot;Next.js &amp; Nest.js&quot;</span>
                    {',\n'}
                    {'    '}
                    <span className="text-[#C0F864]">&quot;PostgreSQL &amp; MongoDB&quot;</span>
                    {',\n'}
                    {'    '}
                    <span className="text-[#C0F864]">&quot;n8n, LangGraph &amp; RAG&quot;</span>
                    {'\n  ],\n'}
                    {'  '}
                    <span className="text-[#6BD6F7]">&quot;status&quot;</span>
                    {': '}
                    <span className="text-[#C0F864]">&quot;Open to Full-Stack &amp; AI Roles&quot;</span>
                    {'\n}'}
                  </code>
                </pre>
              </div>

              {/* Editor Footer */}
              <div className="flex items-center justify-between gap-4 px-5 py-3 border-t border-[#F0EDE4]/15 font-mono-code text-xs text-[#F0EDE4]/70">
                <span>Clean code. Scalable systems.</span>
                <span>UTF-8</span>
              </div>
            </aside>
          </motion.div>
        </div>

        {/* Trace Developer Bottom Proof Strip */}
        <div className="mt-12 lg:mt-14 pt-6 border-t border-[#F0EDE4]/20 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono-code text-xs sm:text-[0.8rem]">
          {proofPoints.map((point) => (
            <div key={point.index} className="inline-flex items-center gap-2.5">
              <span className="font-bold text-[#FFFFFF]">{point.index}</span>
              <span className="text-[#C9D3D2]">{point.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
