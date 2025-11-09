'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Trophy, Clock, Target, TrendingUp, Home } from 'lucide-react'
import ResultSummary from '@/components/ResultSummary'
import { gradeQuiz } from '@/lib/quiz-grader'
import { useEffect, useState } from 'react'

export default function ResultsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [results, setResults] = useState(null)

  useEffect(() => {
    const questionsData = searchParams.get('questions')
    const answersData = searchParams.get('answers')
    const totalTime = searchParams.get('totalTime')
    const mode = searchParams.get('mode')

    if (questionsData && answersData) {
      try {
        const questions = JSON.parse(decodeURIComponent(questionsData))
        const answers = JSON.parse(decodeURIComponent(answersData))
        const gradedResults = gradeQuiz(questions, answers)
        setResults({
          ...gradedResults,
          totalTime: Number.parseInt(totalTime || '0'),
          mode: mode || 'practice',
        })
      } catch (error) {
        console.error('Error parsing results:', error)
        router.push('/')
      }
    } else {
      router.push('/')
    }
  }, [searchParams, router])

  if (!results) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Calculating results...</p>
        </div>
      </div>
    )
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    }
    return `${minutes}m ${secs}s`
  }

  const getScoreColor = () => {
    if (results.percentage >= 80) return 'text-green-600'
    if (results.percentage >= 60) return 'text-amber-600'
    return 'text-red-600'
  }

  const getScoreBg = () => {
    if (results.percentage >= 80) return 'bg-green-50 border-green-200'
    if (results.percentage >= 60) return 'bg-amber-50 border-amber-200'
    return 'bg-red-50 border-red-200'
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className={`card ${getScoreBg()} border-2 mb-8`}>
            <div className="text-center">
              <Trophy className={`w-16 h-16 mx-auto mb-4 ${getScoreColor()}`} />
              <h1 className="text-4xl font-bold text-primary mb-2">
                Quiz Complete!
              </h1>
              <p className="text-slate-600 mb-6">
                {results.mode === 'simulation'
                  ? 'PMP Exam Simulation'
                  : 'Practice Quiz'}
              </p>
              <div className={`text-6xl font-bold mb-2 ${getScoreColor()}`}>
                {results.percentage.toFixed(1)}%
              </div>
              <p className="text-lg text-slate-700">
                {results.correct} out of {results.total} correct
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card text-center">
              <Target className="w-8 h-8 text-secondary mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1">
                {results.correct}
              </div>
              <div className="text-sm text-slate-600">Correct Answers</div>
            </div>
            <div className="card text-center">
              <TrendingUp className="w-8 h-8 text-secondary mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1">
                {results.incorrect}
              </div>
              <div className="text-sm text-slate-600">Incorrect Answers</div>
            </div>
            <div className="card text-center">
              <Clock className="w-8 h-8 text-secondary mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1">
                {formatTime(results.totalTime)}
              </div>
              <div className="text-sm text-slate-600">Time Taken</div>
            </div>
          </div>

          <ResultSummary domainResults={results.domainResults} />

          <div className="flex gap-4 justify-center mt-8">
            <button
              onClick={() => router.push('/')}
              className="btn-secondary flex items-center gap-2"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
