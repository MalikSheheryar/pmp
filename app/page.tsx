'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  BookOpen,
  Zap,
  Target,
  Award,
  Users,
  TrendingUp,
  Clock,
  Star,
  CheckCircle,
  Quote,
} from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Home() {
  const [countUp, setCountUp] = useState({ students: 0, passRate: 0, hours: 0 })

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps

      setCountUp({
        students: Math.floor(1347 * progress),
        passRate: Math.floor(94 * progress),
        hours: Math.floor(15000 * progress),
      })

      if (step >= steps) clearInterval(timer)
    }, interval)

    return () => clearInterval(timer)
  }, [])

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Senior Project Manager',
      company: 'Tech Solutions Inc.',
      image: 'SM',
      text: 'This platform was instrumental in my PMP success! The simulation exams felt just like the real thing. Passed on my first attempt with flying colors!',
      rating: 5,
      certificate: true,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      name: 'Michael Chen',
      role: 'IT Program Manager',
      company: 'Global Systems Ltd.',
      image: 'MC',
      text: 'The detailed explanations and instant feedback helped me understand concepts I struggled with. Worth every penny!',
      rating: 5,
      certificate: true,
      color: 'from-purple-500 to-pink-600',
    },
    {
      name: 'Priya Sharma',
      role: 'Construction PM',
      company: 'BuildRight Construction',
      image: 'PS',
      text: 'I tried other platforms, but this one stands out. The flashcards and domain-specific quizzes made studying efficient and effective.',
      rating: 5,
      certificate: true,
      color: 'from-green-500 to-teal-600',
    },
    {
      name: 'David Rodriguez',
      role: 'Healthcare Project Lead',
      company: 'MediCare Systems',
      image: 'DR',
      text: "Passed my PMP exam with 'Above Target' in all domains! The practice questions were very similar to the actual exam.",
      rating: 5,
      certificate: true,
      color: 'from-orange-500 to-red-600',
    },
    {
      name: 'Emily Watson',
      role: 'Financial Services PM',
      company: 'FinTech Innovations',
      image: 'EW',
      text: 'The exam simulations prepared me perfectly. I felt confident walking into the test center. Highly recommend!',
      rating: 5,
      certificate: true,
      color: 'from-cyan-500 to-blue-600',
    },
    {
      name: 'James Park',
      role: 'Software Development Manager',
      company: 'CodeCraft Studios',
      image: 'JP',
      text: 'Best investment for my PMP prep. The quality of questions and explanations is outstanding. Passed first try!',
      rating: 5,
      certificate: true,
      color: 'from-amber-500 to-orange-600',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6 font-semibold text-sm shadow-sm">
              <CheckCircle className="w-4 h-4" />
              Trusted by 1,300+ Certified PMPs
            </div>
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

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100"
            >
              <Users className="w-12 h-12 mx-auto mb-3 text-blue-600" />
              <div className="text-5xl font-bold mb-2 text-blue-600">
                {countUp.students}+
              </div>
              <div className="text-slate-600 text-lg font-medium">
                Students Passed
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100"
            >
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-green-600" />
              <div className="text-5xl font-bold mb-2 text-green-600">
                {countUp.passRate}%
              </div>
              <div className="text-slate-600 text-lg font-medium">
                Average Pass Rate
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100"
            >
              <Clock className="w-12 h-12 mx-auto mb-3 text-amber-600" />
              <div className="text-5xl font-bold mb-2 text-amber-600">
                {countUp.hours.toLocaleString()}+
              </div>
              <div className="text-slate-600 text-lg font-medium">
                Practice Hours
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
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
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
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

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full mb-4 font-semibold text-sm">
              <Award className="w-4 h-4" />
              Verified Success Stories
            </div>
            <h2 className="text-4xl font-bold text-primary mb-3">
              Real Success from Real PMPs
            </h2>
            <p className="text-slate-600 text-lg">
              Join thousands of professionals who achieved their dreams with us
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 overflow-hidden group"
              >
                {/* Decorative gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                {/* Quote icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-16 h-16 text-slate-400" />
                </div>

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-xl flex-shrink-0 shadow-md`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      {testimonial.image}
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-slate-800 text-lg">
                          {testimonial.name}
                        </h4>
                        {testimonial.certificate && (
                          <motion.div
                            className="bg-green-100 rounded-full p-1"
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            transition={{ duration: 0.5 }}
                          >
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </motion.div>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 font-medium">
                        {testimonial.role}
                      </p>
                      <p className="text-xs text-slate-500">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + i * 0.1 }}
                      >
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Bottom accent line */}
                  <motion.div
                    className={`h-1 bg-gradient-to-r ${testimonial.color} rounded-full mt-4 w-0 group-hover:w-full transition-all duration-500`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-12 shadow-xl border border-slate-200"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Ready to Pass Your PMP® Exam?
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              Join our successful community and start your journey today
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get Started Free
              <Target className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
