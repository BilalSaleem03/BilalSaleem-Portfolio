'use client'

import { useState, useEffect } from 'react'
import { FiMenu, FiX, FiDownload, FiArrowUpRight } from 'react-icons/fi'
import { PROFILE, downloadResume } from '@/data/portfolioData'

const NAV_ITEMS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Honors', href: '#honors' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1))
      const current = sectionIds.find((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top <= 120 && rect.bottom >= 120
      })
      if (current) setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-[#F5F2EA]/95 backdrop-blur-md border-b border-[#D1D1D1]">
      <div className="max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-4">
          {/* Trace Developer Brand Lockup with Noman Ali Colors */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#home')
            }}
            className="inline-flex items-center gap-3 group shrink-0"
          >
            <span className="font-mono-code text-base font-bold text-[#004743] tracking-tight">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-lg font-bold tracking-[-0.03em] text-[#000000]">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            <ul className="flex items-center gap-5 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1)
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(item.href)
                      }}
                      className={`font-display text-sm font-semibold tracking-[-0.02em] py-1.5 transition-colors duration-200 ${
                        isActive
                          ? 'text-[#004743] underline decoration-2 underline-offset-[6px]'
                          : 'text-[#535F5E] hover:text-[#000000]'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2.5 pl-2">
              <button
                type="button"
                onClick={downloadResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#004743] text-[#FFFFFF] font-display text-sm font-bold hover:bg-[#00312E] transition-colors duration-200 cursor-pointer"
              >
                <FiDownload size={15} aria-hidden="true" />
                <span>Resume</span>
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#contact')
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#000000] text-[#000000] font-display text-sm font-bold hover:bg-[#000000] hover:text-[#FFFFFF] transition-colors duration-200"
              >
                <span>Get in touch</span>
                <FiArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[10px] border border-[#D1D1D1] text-[#000000] hover:bg-[#F0EDE4] transition-colors cursor-pointer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <FiX size={20} aria-hidden="true" /> : <FiMenu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="lg:hidden bg-[#F5F2EA] border-t border-[#D1D1D1]"
        >
          <div className="max-w-[1232px] mx-auto px-4 py-4 space-y-2">
            <ul className="space-y-1 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1)
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(item.href)
                      }}
                      className={`block px-3.5 py-2.5 rounded-[10px] font-display text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#004743] text-[#FFFFFF]'
                          : 'text-[#000000] hover:bg-[#F0EDE4]'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  downloadResume()
                  setIsOpen(false)
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#004743] text-[#FFFFFF] font-display text-sm font-bold cursor-pointer"
              >
                <FiDownload size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#contact')
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] border border-[#000000] text-[#000000] font-display text-sm font-bold"
              >
                <span>Get in touch</span>
                <FiArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
