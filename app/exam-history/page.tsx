'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  ClipboardList,
  Trophy,
  Clock,
  Calendar,
  Eye,
  Loader2,
  AlertCircle,
  TrendingUp,
  Target,
} from 'lucide-react'
import { useAuth } from '@/context/auth-context'
import { getUserExamResults, type ExamResult } from '@/lib/exam-session-manager'

export default function ExamHistoryPage() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const [examResults, setExamResults] = useState<ExamResult[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [authLoading, isAuthenticated, router])

  useEffect(() => {
    const loadResults = async () => {
      if (!user) return

      try {
        setLoading(true)
        const results = await getUserExamResults(user.id)
        setExamResults(results)
      } catch (err) {
        console.error('Error loading exam results:', err)
        setError('Failed to load exam history')
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      loadResults()
    }
  }, [user])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-amber-600'
    return 'text-red-600'
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200'
    if (score >= 60) return 'bg-amber-50 border-amber-200'
    return 'bg-red-50 border-red-200'
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading exam history...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Error</h2>
            <p className="text-slate-600 mb-6">{error}</p>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <ClipboardList className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Exam History
              </h1>
              <p className="text-slate-600">
                Review all your completed exam attempts
              </p>
            </div>
          </div>

          {/* Stats Summary */}
          {examResults.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="w-6 h-6 text-blue-600" />
                  <span className="text-sm font-semibold text-slate-600">
                    Total Attempts
                  </span>
                </div>
                <div className="text-3xl font-bold text-slate-900">
                  {examResults.length}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy className="w-6 h-6 text-amber-600" />
                  <span className="text-sm font-semibold text-slate-600">
                    Average Score
                  </span>
                </div>
                <div className="text-3xl font-bold text-slate-900">
                  {(
                    examResults.reduce((sum, r) => sum + r.score, 0) /
                    examResults.length
                  ).toFixed(1)}
                  %
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  <span className="text-sm font-semibold text-slate-600">
                    Best Score
                  </span>
                </div>
                <div className="text-3xl font-bold text-slate-900">
                  {Math.max(...examResults.map((r) => r.score)).toFixed(1)}%
                </div>
              </div>
            </div>
          )}

          {/* Exam Results List */}
          {examResults.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
              <ClipboardList className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                No Exam History Yet
              </h2>
              <p className="text-slate-600 mb-6">
                Complete your first exam simulation to see your results here
              </p>
              <button
                onClick={() => router.push('/simulation')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all"
              >
                Start Simulation
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {examResults.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-semibold">
                            {result.mode === 'simulation'
                              ? 'Simulation'
                              : 'Practice'}
                          </span>
                          <span className="text-sm text-slate-500">
                            Attempt #{examResults.length - index}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Calendar className="w-4 h-4" />
                          {formatDate(result.completedAt)}
                        </div>
                      </div>

                      <div
                        className={`px-6 py-3 rounded-xl border-2 ${getScoreBg(result.score)}`}
                      >
                        <div
                          className={`text-3xl font-bold ${getScoreColor(result.score)}`}
                        >
                          {result.score.toFixed(1)}%
                        </div>
                        <div className="text-xs text-slate-600 mt-1">
                          {result.correctCount}/{result.totalQuestions} correct
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-green-600" />
                        <div>
                          <div className="text-sm font-semibold text-slate-700">
                            {result.correctCount}
                          </div>
                          <div className="text-xs text-slate-500">Correct</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                        <div>
                          <div className="text-sm font-semibold text-slate-700">
                            {result.incorrectCount}
                          </div>
                          <div className="text-xs text-slate-500">
                            Incorrect
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <div>
                          <div className="text-sm font-semibold text-slate-700">
                            {formatTime(result.timeTaken || 0)}
                          </div>
                          <div className="text-xs text-slate-500">Duration</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <ClipboardList className="w-5 h-5 text-purple-600" />
                        <div>
                          <div className="text-sm font-semibold text-slate-700">
                            {result.totalQuestions}
                          </div>
                          <div className="text-xs text-slate-500">
                            Questions
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => router.push(`/exam-history/${result.id}`)}
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all flex items-center justify-center gap-2"
                    >
                      <Eye className="w-5 h-5" />
                      Review Exam
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
