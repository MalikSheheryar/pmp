'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Home,
  CheckCircle,
  XCircle,
  BookOpen,
  Trophy,
  Clock,
  Target,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react'
import { useAuth } from '@/context/auth-context'
import { getExamResultById, type ExamResult } from '@/lib/exam-session-manager'

export default function ExamReviewDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const [examResult, setExamResult] = useState<ExamResult | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [authLoading, isAuthenticated, router])

  useEffect(() => {
    const loadExamResult = async () => {
      if (!user || !params.id) return

      try {
        setLoading(true)
        const result = await getExamResultById(params.id as string, user.id)

        if (!result) {
          setError('Exam result not found')
          return
        }

        setExamResult(result)
      } catch (err) {
        console.error('Error loading exam result:', err)
        setError('Failed to load exam result')
      } finally {
        setLoading(false)
      }
    }

    if (user && params.id) {
      loadExamResult()
    }
  }, [user, params.id])

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading exam review...</p>
        </div>
      </div>
    )
  }

  if (error || !examResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {error || 'Exam Not Found'}
            </h2>
            <p className="text-slate-600 mb-6">
              Unable to load the exam result
            </p>
            <button
              onClick={() => router.push('/exam-history')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Back to History
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = examResult.questions[currentIndex]
  const userAnswer =
    examResult.answers[currentQuestion.id || currentQuestion._id]
  const isMultiChoice = currentQuestion.type === 'multi'
  const correctAnswers = Array.isArray(currentQuestion.correct)
    ? currentQuestion.correct
    : [currentQuestion.correct]

  const isCorrect = isMultiChoice
    ? correctAnswers.length === (userAnswer?.length || 0) &&
      correctAnswers.every((ans: string) => userAnswer?.includes(ans))
    : correctAnswers.includes(userAnswer)

  const isSelected = (choice: string) => {
    if (isMultiChoice) {
      return userAnswer?.includes(choice)
    }
    return userAnswer === choice
  }

  const getChoiceStyle = (choice: string) => {
    const isCorrectChoice = correctAnswers.includes(choice)
    const isSelectedChoice = isSelected(choice)

    if (isCorrectChoice && isSelectedChoice) {
      return 'border-green-500 bg-green-50'
    }
    if (isCorrectChoice) {
      return 'border-green-500 bg-green-50'
    }
    if (isSelectedChoice) {
      return 'border-red-500 bg-red-50'
    }
    return 'border-slate-200 bg-white'
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  const getScoreColor = () => {
    if (examResult.score >= 80) return 'text-green-600'
    if (examResult.score >= 60) return 'text-amber-600'
    return 'text-red-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <button
            onClick={() => router.push('/exam-history')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to History
          </button>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <Trophy className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <div className={`text-3xl font-bold ${getScoreColor()}`}>
                {examResult.score.toFixed(1)}%
              </div>
              <div className="text-sm text-slate-600">Score</div>
            </div>

            <div className="text-center">
              <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-slate-900">
                {examResult.correctCount}
              </div>
              <div className="text-sm text-slate-600">Correct</div>
            </div>

            <div className="text-center">
              <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-slate-900">
                {examResult.incorrectCount}
              </div>
              <div className="text-sm text-slate-600">Incorrect</div>
            </div>

            <div className="text-center">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-slate-900">
                {formatTime(examResult.timeTaken || 0)}
              </div>
              <div className="text-sm text-slate-600">Duration</div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 text-center text-sm text-slate-600">
            Completed on {formatDate(examResult.completedAt)}
          </div>
        </motion.div>

        {/* Progress Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-bold text-slate-800">
              Question {currentIndex + 1}{' '}
              <span className="text-slate-400">of</span>{' '}
              {examResult.questions.length}
            </span>
            <span className="text-sm text-slate-600">
              {examResult.mode === 'simulation' ? 'Simulation' : 'Practice'}
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-blue-500 h-3 rounded-full transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / examResult.questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-6"
          >
            {/* Question Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold">
                  {currentQuestion.domain}
                </span>
                {isCorrect ? (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-semibold flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    Correct
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm font-semibold flex items-center gap-1">
                    <XCircle className="w-4 h-4" />
                    Incorrect
                  </span>
                )}
              </div>
              <h2 className="text-xl font-semibold text-slate-800 leading-relaxed">
                {currentQuestion.question}
              </h2>
              {isMultiChoice && (
                <div className="mt-3 flex items-center gap-2 text-blue-600">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    Multiple answers required
                  </span>
                </div>
              )}
            </div>

            {/* Answer Choices */}
            <div className="space-y-3 mb-6">
              {Object.entries(currentQuestion.choices).map(
                ([key, value]: [string, any]) => (
                  <div
                    key={key}
                    className={`p-5 rounded-xl border-2 transition-all ${getChoiceStyle(key)}`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-slate-100 text-slate-700 rounded-lg font-bold text-sm">
                        {key}
                      </span>
                      <span className="text-slate-700 flex-1 leading-relaxed pt-1">
                        {value}
                      </span>
                      {correctAnswers.includes(key) && (
                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      )}
                      {isSelected(key) && !correctAnswers.includes(key) && (
                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Explanation Section */}
            <div
              className={`p-6 rounded-xl ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}
            >
              <div className="flex items-start gap-3 mb-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                )}
                <div className="flex-1">
                  <h3
                    className={`font-bold text-lg mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}
                  >
                    {isCorrect ? 'Correct Answer' : 'Incorrect Answer'}
                  </h3>
                  <p className="text-slate-700 leading-relaxed mb-3">
                    <span className="font-semibold">Correct Answer: </span>
                    {correctAnswers.join(', ')}
                  </p>
                  {!isCorrect && userAnswer && (
                    <p className="text-slate-700 leading-relaxed mb-3">
                      <span className="font-semibold">Your Answer: </span>
                      {Array.isArray(userAnswer)
                        ? userAnswer.join(', ')
                        : userAnswer}
                    </p>
                  )}
                </div>
              </div>

              {currentQuestion.explanation && (
                <div className="pl-9">
                  <p className="text-slate-700 leading-relaxed mb-4">
                    <span className="font-semibold">Explanation: </span>
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {currentQuestion.reference && (
                <div className="pl-9 flex items-start gap-2 text-sm text-slate-600 bg-white/50 p-3 rounded-lg">
                  <BookOpen className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    <span className="font-semibold">Reference: </span>
                    {currentQuestion.reference}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <button
            onClick={() => router.push('/exam-history')}
            className="flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-300 transition-all"
          >
            <Home className="w-5 h-5" />
            Back to History
          </button>

          <button
            onClick={() =>
              setCurrentIndex(
                Math.min(examResult.questions.length - 1, currentIndex + 1)
              )
            }
            disabled={currentIndex === examResult.questions.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
