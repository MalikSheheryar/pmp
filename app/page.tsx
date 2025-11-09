'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, Zap, Target, Award } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
              Master the PMP® Exam
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Comprehensive practice platform with interactive quizzes, full
              exam simulations, and detailed explanations to help you ace the
              PMP certification.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4 justify-center mb-12"
          >
            <Link
              href="/short-quiz"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Quick Practice
            </Link>
            <Link
              href="/long-quiz"
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              <BookOpen className="w-5 h-5" />
              Extended Practice
            </Link>
            <Link
              href="/simulation"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              <Target className="w-5 h-5" />
              Full Simulation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Why Choose Our Platform?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Targeted Practice',
                description:
                  'Practice by knowledge domain or take full-length exams powered by Sanity CMS',
              },
              {
                icon: Zap,
                title: 'Instant Feedback',
                description:
                  'Get immediate explanations and PMBOK references for every question',
              },
              {
                icon: Award,
                title: 'Secure Payments',
                description:
                  'Stripe integration for exam simulations with session-based access control',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="card text-center"
              >
                <feature.icon className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
