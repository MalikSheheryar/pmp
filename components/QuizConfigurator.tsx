'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Filter } from 'lucide-react'

const DOMAINS = [
  { id: 'People', label: 'People (42%)' },
  { id: 'Process', label: 'Process (50%)' },
  { id: 'Business Environment', label: 'Business Environment (8%)' },
]

interface QuizConfiguratorProps {
  onStart: (config: any) => void
  minQuestions: number
  maxQuestions: number
  title: string
}

export default function QuizConfigurator({
  onStart,
  minQuestions,
  maxQuestions,
  title,
}: QuizConfiguratorProps) {
  const [selectedDomains, setSelectedDomains] = useState<string[]>([])
  const [questionCount, setQuestionCount] = useState(
    Math.floor((minQuestions + maxQuestions) / 2)
  )

  const handleToggleDomain = (domain: string) => {
    setSelectedDomains((prev) =>
      prev.includes(domain)
        ? prev.filter((d) => d !== domain)
        : [...prev, domain]
    )
  }

  const handleStart = () => {
    const domains =
      selectedDomains.length > 0 ? selectedDomains : DOMAINS.map((d) => d.id)
    onStart({
      questionCount,
      domains,
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <Filter className="w-8 h-8 text-secondary" />
            <h1 className="text-3xl font-bold text-primary">{title}</h1>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-4">
                Number of Questions
              </label>
              <input
                type="range"
                min={minQuestions}
                max={maxQuestions}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-slate-600 mt-2">
                <span>{minQuestions}</span>
                <span className="text-lg font-bold text-primary">
                  {questionCount} Questions
                </span>
                <span>{maxQuestions}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Select Domains (Optional)
              </label>
              <div className="space-y-2">
                {DOMAINS.map((domain) => (
                  <label
                    key={domain.id}
                    className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedDomains.includes(domain.id)}
                      onChange={() => handleToggleDomain(domain.id)}
                      className="w-4 h-4"
                    />
                    <span className="text-slate-700 font-medium">
                      {domain.label}
                    </span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Leave unchecked to practice all domains
              </p>
            </div>

            <button
              onClick={handleStart}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-lg mt-8"
            >
              <Play className="w-6 h-6" />
              Start Quiz
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
