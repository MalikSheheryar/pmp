'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-primary mb-6">
            About PMP® Practice
          </h1>

          <div className="card mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">
              Our Mission
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              PMP® Practice is dedicated to helping project management
              professionals prepare for and pass the Project Management
              Professional (PMP®) certification exam. We provide comprehensive,
              high-quality practice materials powered by Sanity CMS with Stripe
              payment integration for premium simulations.
            </p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-semibold text-primary mb-6">
              Key Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Customizable practice quizzes with 10-100 questions',
                'Full 180-question PMP exam simulation with 230-minute timer',
                'Questions powered by Sanity CMS with JSON import',
                'Instant feedback with detailed explanations',
                'PMBOK references for every question',
                'Stripe payment integration for simulations',
                'Session-based tracking with 2 attempts per license',
                'Resume exams from where you left off',
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
