'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, BookOpen } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const flashcardLinks = [
    { href: '/flashcards/integration', label: 'Integration' },
    { href: '/flashcards/scope', label: 'Scope' },
    { href: '/flashcards/schedule', label: 'Schedule' },
    { href: '/flashcards/cost', label: 'Cost' },
    { href: '/flashcards/quality', label: 'Quality' },
    { href: '/flashcards/resources', label: 'Resources' },
    { href: '/flashcards/communications', label: 'Communications' },
    { href: '/flashcards/risk', label: 'Risk' },
    { href: '/flashcards/procurement', label: 'Procurement' },
    { href: '/flashcards/stakeholder', label: 'Stakeholder' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl text-primary"
        >
          <BookOpen className="w-6 h-6" />
          PMP® Practice
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/short-quiz"
            className="text-slate-700 hover:text-primary transition-colors"
          >
            Short Quiz
          </Link>
          <Link
            href="/long-quiz"
            className="text-slate-700 hover:text-primary transition-colors"
          >
            Long Quiz
          </Link>
          <Link
            href="/simulation"
            className="text-slate-700 hover:text-primary transition-colors"
          >
            Simulation
          </Link>
          <div className="relative group">
            <button className="text-slate-700 hover:text-primary transition-colors flex items-center gap-1">
              Flashcards
            </button>
            <div className="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
              {flashcardLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-2 text-slate-700 hover:bg-slate-100 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/about"
            className="text-slate-700 hover:text-primary transition-colors"
          >
            About
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-700 hover:text-primary"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-200"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                href="/short-quiz"
                className="block text-slate-700 hover:text-primary py-2"
              >
                Short Quiz
              </Link>
              <Link
                href="/long-quiz"
                className="block text-slate-700 hover:text-primary py-2"
              >
                Long Quiz
              </Link>
              <Link
                href="/simulation"
                className="block text-slate-700 hover:text-primary py-2"
              >
                Simulation
              </Link>
              <div className="py-2">
                <p className="text-sm font-semibold text-slate-600 mb-2">
                  Flashcards
                </p>
                <div className="pl-4 space-y-1">
                  {flashcardLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block text-slate-700 hover:text-primary py-1 text-sm"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href="/about"
                className="block text-slate-700 hover:text-primary py-2"
              >
                About
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
