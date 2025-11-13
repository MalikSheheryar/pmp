'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Trophy,
  Clock,
  Target,
  TrendingUp,
  Home,
  ClipboardList,
  Sparkles,
  Zap,
  Award,
  TrendingDown,
  HeartHandshake,
} from 'lucide-react'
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
    if (results.percentage >= 90) return 'text-emerald-600'
    if (results.percentage >= 80) return 'text-green-600'
    if (results.percentage >= 70) return 'text-amber-600'
    if (results.percentage >= 60) return 'text-orange-600'
    return 'text-red-600'
  }

  const getScoreBg = () => {
    if (results.percentage >= 90) return 'bg-emerald-50 border-emerald-200'
    if (results.percentage >= 80) return 'bg-green-50 border-green-200'
    if (results.percentage >= 70) return 'bg-amber-50 border-amber-200'
    if (results.percentage >= 60) return 'bg-orange-50 border-orange-200'
    return 'bg-red-50 border-red-200'
  }

  const getMotivationalMessage = () => {
    const percentage = results.percentage

    if (percentage >= 90) {
      return {
        icon: <Award className="w-10 h-10 text-emerald-600" />,
        title: '🎉 Outstanding Performance!',
        message:
          "You're absolutely crushing it! With this score, you're ready to ace the PMP exam. Keep up this exceptional work!",
        bgColor: 'bg-gradient-to-r from-emerald-50 to-green-50',
        borderColor: 'border-emerald-300',
        textColor: 'text-emerald-700',
      }
    } else if (percentage >= 80) {
      return {
        icon: <Trophy className="w-10 h-10 text-green-600" />,
        title: '🌟 Excellent Work!',
        message:
          "You're performing really well! Push a little harder to reach 90%+ and you'll be in the elite zone. You're almost there!",
        bgColor: 'bg-gradient-to-r from-green-50 to-emerald-50',
        borderColor: 'border-green-300',
        textColor: 'text-green-700',
      }
    } else if (percentage >= 70) {
      return {
        icon: <Zap className="w-10 h-10 text-amber-600" />,
        title: '💪 Good Start!',
        message:
          "You're on the right track! Aim for 85%+ to feel truly confident. Review your weak areas and practice more - you can do this!",
        bgColor: 'bg-gradient-to-r from-amber-50 to-yellow-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-700',
      }
    } else if (percentage >= 60) {
      return {
        icon: <Target className="w-10 h-10 text-orange-600" />,
        title: '📚 Keep Pushing!',
        message:
          "Don't give up! You're building your knowledge. Focus on understanding concepts deeply, not just memorizing. Every expert was once a beginner!",
        bgColor: 'bg-gradient-to-r from-orange-50 to-amber-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-700',
      }
    } else {
      return {
        icon: <HeartHandshake className="w-10 h-10 text-red-600" />,
        title: '🚀 Every Journey Starts Somewhere!',
        message:
          "This is just the beginning! Don't be discouraged - every PMP started where you are. Review the fundamentals, practice daily, and watch your score soar. You've got this!",
        bgColor: 'bg-gradient-to-r from-red-50 to-orange-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-700',
      }
    }
  }

  const motivational = getMotivationalMessage()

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

          {/* Motivational Message Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`${motivational.bgColor} border-2 ${motivational.borderColor} rounded-2xl p-6 mb-8 shadow-lg`}
          >
            <div className="flex items-start gap-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  delay: 0.4,
                }}
                className="flex-shrink-0"
              >
                {motivational.icon}
              </motion.div>
              <div className="flex-1">
                <h3
                  className={`text-2xl font-bold mb-2 ${motivational.textColor}`}
                >
                  {motivational.title}
                </h3>
                <p className="text-slate-700 text-lg leading-relaxed">
                  {motivational.message}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              className="card text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <Target className="w-8 h-8 text-secondary mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1">
                {results.correct}
              </div>
              <div className="text-sm text-slate-600">Correct Answers</div>
            </motion.div>
            <motion.div
              className="card text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <TrendingUp className="w-8 h-8 text-secondary mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1">
                {results.incorrect}
              </div>
              <div className="text-sm text-slate-600">Incorrect Answers</div>
            </motion.div>
            <motion.div
              className="card text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <Clock className="w-8 h-8 text-secondary mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1">
                {formatTime(results.totalTime)}
              </div>
              <div className="text-sm text-slate-600">Time Taken</div>
            </motion.div>
          </div>

          <ResultSummary domainResults={results.domainResults} />

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <button
              onClick={() => router.push('/')}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </button>
            {results.mode === 'simulation' && (
              <button
                onClick={() => router.push('/exam-history')}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <ClipboardList className="w-5 h-5" />
                View Exam History
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
