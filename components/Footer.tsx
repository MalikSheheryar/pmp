'use client'

import Link from 'next/link'
import { Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">PMP® Practice</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Comprehensive PMP exam preparation platform with interactive
              quizzes, simulations, and flashcards.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.pmi.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors flex items-center gap-1"
                >
                  PMI Official <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.pmi.org/certifications/types/project-management-professional-pmp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors flex items-center gap-1"
                >
                  PMP Certification <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-400 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-300 mb-4 md:mb-0">
              © 2025 PMP® Practice. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:support@pmpractice.com"
                className="hover:text-white transition-colors"
              >
                support@pmpractice.com
              </a>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            PMI, PMP, PMBOK, and the PMI Registered Education Provider logo are
            registered marks of the Project Management Institute, Inc.
          </p>
        </div>
      </div>
    </footer>
  )
}
