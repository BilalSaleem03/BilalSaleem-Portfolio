'use client'

import { MotionConfig } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Honors from '@/components/Honors'
import Contact from '@/components/Contact'
import { PROFILE } from '@/data/portfolioData'

export default function Home() {
  const currentYear = new Date().getFullYear()

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col bg-[#F5F2EA]">
        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Honors />
          <Contact />
        </main>

        {/* Noman Ali Footer Bar on Deep Forest Teal */}
        <footer className="bg-[#004743] text-[#FFFFFF] border-t border-[#F0EDE4]/15 py-8">
          <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <a href="#home" className="inline-flex items-center gap-2.5 text-[#FFFFFF]">
              <span className="font-mono-code text-sm font-bold text-[#C0F864]">
                {PROFILE.monogram}
              </span>
              <span className="font-display text-lg font-bold tracking-[-0.03em]">
                {PROFILE.name}
              </span>
            </a>

            <p className="font-body text-sm text-[#F0EDE4]/80 text-center">
              © {currentYear} {PROFILE.name}. All rights reserved.
            </p>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#F0EDE4]/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#004743] transition-colors"
              >
                <FiGithub size={17} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#F0EDE4]/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#004743] transition-colors"
              >
                <FiLinkedin size={17} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#F0EDE4]/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#004743] transition-colors"
              >
                <FiMail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
