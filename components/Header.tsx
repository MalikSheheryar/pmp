'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, BookOpen, LogOut, User, Sparkles, Zap } from 'lucide-react'
import { useAuth } from '@/context/auth-context'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const { user, logout, isAuthenticated } = useAuth()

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

  const handleLogout = () => {
    logout()
    setIsOpen(false)
    router.push('/')
  }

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
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/short-quiz"
            className="relative group text-slate-700 hover:text-primary transition-colors font-medium"
          >
            <span className="flex items-center gap-1.5">
              Short Quiz
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-300">
                FREE
              </span>
            </span>
          </Link>

          <Link
            href="/long-quiz"
            className="relative group text-slate-700 hover:text-primary transition-colors font-medium"
          >
            <span className="flex items-center gap-1.5">
              Long Quiz
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-300">
                FREE
              </span>
            </span>
          </Link>

          <Link href="/simulation" className="relative group">
            <span className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105">
              <Sparkles className="w-4 h-4" />
              Simulation
              <span className="px-2 py-0.5 bg-white/90 text-amber-700 text-xs font-bold rounded-full">
                PRO
              </span>
            </span>
          </Link>

          <Link
            href="/exam-history"
            className="text-slate-700 hover:text-primary transition-colors font-medium"
          >
            Exam History
          </Link>
          <Link
            href="/blog"
            className="text-slate-700 hover:text-primary transition-colors font-medium"
          >
            Blog
          </Link>

          <Link
            href="/about"
            className="text-slate-700 hover:text-primary transition-colors font-medium"
          >
            About
          </Link>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-6 ml-2">
            {isAuthenticated && user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-semibold">
                  <User className="w-4 h-4" />
                  {user.name}
                </button>
                <div className="absolute right-0 mt-0 w-40 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-100 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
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
                className="flex items-center justify-between text-slate-700 hover:text-primary py-2 font-medium"
                onClick={() => setIsOpen(false)}
              >
                <span>Short Quiz</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-300">
                  FREE
                </span>
              </Link>

              <Link
                href="/long-quiz"
                className="flex items-center justify-between text-slate-700 hover:text-primary py-2 font-medium"
                onClick={() => setIsOpen(false)}
              >
                <span>Long Quiz</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-300">
                  FREE
                </span>
              </Link>

              <Link
                href="/simulation"
                className="block"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold shadow-md">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Simulation
                  </span>
                  <span className="px-2 py-0.5 bg-white/90 text-amber-700 text-xs font-bold rounded-full">
                    PRO
                  </span>
                </div>
              </Link>

              <Link
                href="/exam-history"
                className="block text-slate-700 hover:text-primary py-2 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Exam History
              </Link>
              <Link
                href="Blog"
                className="block text-slate-700 hover:text-primary py-2 font-medium"
                onClick={() => setIsOpen(false)}
              >
                Blog{' '}
              </Link>

              <Link
                href="/about"
                className="block text-slate-700 hover:text-primary py-2 font-medium"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>

              <div className="border-t border-slate-200 pt-4 mt-4">
                {isAuthenticated && user ? (
                  <div className="space-y-3">
                    <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold">
                      <User className="w-4 h-4 inline mr-2" />
                      {user.name}
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-slate-700 hover:bg-slate-100 text-left flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Link
                      href="/login"
                      className="flex-1 px-4 py-2 text-blue-600 font-semibold text-center hover:bg-blue-50 rounded-lg"
                      onClick={() => setIsOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-center hover:bg-blue-700 shadow-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
