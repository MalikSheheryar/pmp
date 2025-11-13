'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Award,
  Clock,
  AlertCircle,
  Play,
  Lock,
  LogIn,
  RefreshCw,
  CheckCircle,
  Zap,
} from 'lucide-react'
import QuizRunner from '@/components/QuizRunner'
import { StripePaymentModal } from '@/components/StripePaymentModal'
import { getDomainStatistics, getTotalQuestionCount } from '@/lib/sanity-client'
import { useAuth } from '@/context/auth-context'
import { supabase, isSupabaseConfigured } from '@/lib/supabase-client'

export default function SimulationPage() {
  const router = useRouter()
  const {
    isAuthenticated,
    hasLicense,
    refreshLicense,
    attemptsRemaining,
    attemptsUsed,
    user,
  } = useAuth()
  const [started, setStarted] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [loading, setLoading] = useState(true)
  const [domainStats, setDomainStats] = useState<any>(null)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [hasActiveSession, setHasActiveSession] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      const stats = await getDomainStatistics()
      const total = await getTotalQuestionCount()
      setDomainStats(stats)
      setTotalQuestions(total)
      setLoading(false)
    }
    loadStats()
  }, [])

  // Check for active session
  useEffect(() => {
    const checkActiveSession = async () => {
      if (!isAuthenticated || !user) {
        setCheckingSession(false)
        return
      }

      try {
        if (!isSupabaseConfigured()) {
          // Check localStorage
          const sessionKey = `exam_session_${user.id}_simulation`
          const sessionData = localStorage.getItem(sessionKey)
          setHasActiveSession(!!sessionData)
          setCheckingSession(false)
          return
        }

        // Check database
        const { data, error } = await supabase
          .from('exam_sessions')
          .select('id')
          .eq('user_id', user.id)
          .eq('mode', 'simulation')
          .eq('is_active', true)
          .is('completed_at', null)
          .limit(1)
          .maybeSingle()

        if (!error && data) {
          setHasActiveSession(true)
        }
      } catch (error) {
        console.error('[Simulation] Error checking session:', error)
      } finally {
        setCheckingSession(false)
      }
    }

    checkActiveSession()
  }, [isAuthenticated, user])

  // Refresh license when component mounts
  useEffect(() => {
    if (isAuthenticated) {
      refreshLicense()
    }
  }, [isAuthenticated])

  const handleStart = () => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    // Check license status
    if (!hasLicense || attemptsRemaining <= 0) {
      setShowPayment(true)
    } else {
      setStarted(true)
    }
  }

  const handlePaymentSuccess = async () => {
    console.log('[Simulation] Payment successful, refreshing license...')
    setShowPayment(false)

    // Wait for payment webhook
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Refresh license
    await refreshLicense()

    console.log('[Simulation] License refreshed')

    // Start exam if license is active
    setTimeout(() => {
      if (hasLicense && attemptsRemaining > 0) {
        setStarted(true)
      } else {
        alert('Payment received! Please wait a moment and refresh the page.')
      }
    }, 1000)
  }

  const handleComplete = async () => {
    // Refresh license after completing exam
    await refreshLicense()
    setStarted(false)
    setHasActiveSession(false)
  }

  if (loading || checkingSession) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (started) {
    return (
      <QuizRunner
        config={{ questionCount: 180, domains: ['all'] }}
        mode="simulation"
        onComplete={handleComplete}
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card"
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-10 h-10 text-secondary" />
            <h1 className="text-3xl font-bold text-primary">
              PMP® Exam Simulation
            </h1>
          </div>
          <div className="bg-gradient-to-r from-secondary/10 to-primary/10 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-primary mb-4">
              Exam Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary" />
                <span>
                  <strong>Duration:</strong> 230 minutes (3h 50m)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-secondary" />
                <span>
                  <strong>Questions:</strong> 180
                </span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-secondary" />
                <span>
                  <strong>Question Pool:</strong> {totalQuestions} questions
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span>
                  <strong>Resumable:</strong> Yes
                </span>
              </div>
            </div>
          </div>
          {/* Active Session Warning
          {hasActiveSession && isAuthenticated && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">
                    Resume In-Progress Exam
                  </h3>
                  <p className="text-sm text-blue-800 mb-2">
                    You have an incomplete exam. Click "Begin Exam" to resume
                    from where you left off.
                  </p>
                  <p className="text-xs text-blue-700">
                    Your progress, answers, and remaining time are saved
                    automatically.
                  </p>
                </div>
              </div>
            </div>
          )} */}
          {!isAuthenticated && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <LogIn className="w-6 h-6 text-amber-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-amber-900 mb-2">
                    Login Required
                  </h3>
                  <p className="text-sm text-amber-800 mb-4">
                    You need to be logged in to access exam simulations.
                  </p>
                </div>
              </div>
            </div>
          )}
          {isAuthenticated && (!hasLicense || attemptsRemaining === 0) && (
            <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-lg p-5 mb-6 shadow-lg">
              <div className="flex gap-3">
                <Lock className="w-6 h-6 text-red-600 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-red-900">
                      {attemptsUsed > 0
                        ? 'No Attempts Remaining'
                        : 'License Required'}
                    </h3>
                    <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      SPECIAL OFFER
                    </span>
                  </div>
                  <p className="text-sm text-red-800 mb-3">
                    {attemptsUsed > 0
                      ? `You've used all ${attemptsUsed} exam attempts. Purchase a new license to continue.`
                      : 'Purchase a license to access exam simulations.'}
                  </p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-red-600">
                        $19.99
                      </span>
                      <span className="text-xl text-slate-400 line-through">
                        $39.99
                      </span>
                    </div>
                    <span className="bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                      50% OFF
                    </span>
                  </div>
                  <p className="text-sm text-red-700 mt-2 font-medium">
                    <strong>2 exam attempts</strong> •{' '}
                    <strong>30 days validity</strong>
                  </p>
                </div>
              </div>
            </div>
          )}
          {isAuthenticated && hasLicense && attemptsRemaining > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <AlertCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">
                    License Active
                  </h3>
                  <p className="text-sm text-green-800">
                    You have{' '}
                    <strong>
                      {attemptsRemaining} attempt
                      {attemptsRemaining !== 1 ? 's' : ''}
                    </strong>{' '}
                    remaining out of 2 total.
                  </p>
                  {attemptsUsed > 0 && (
                    <p className="text-xs text-green-700 mt-1">
                      (You've completed {attemptsUsed} attempt
                      {attemptsUsed !== 1 ? 's' : ''})
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <div className="flex gap-3">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-amber-900 mb-2">
                  Important Notes
                </h3>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>✓ Login required to take exam simulations</li>
                  <li>
                    ✓{' '}
                    <span className="font-semibold">
                      $19.99 for 2 exam attempts
                    </span>{' '}
                    (30 days validity) -{' '}
                    <span className="text-red-600 font-bold">50% OFF!</span>
                  </li>
                  <li>✓ Attempts are consumed only when you SUBMIT the exam</li>
                  <li>
                    ✓ You can pause and resume anytime - progress is auto-saved
                  </li>
                  <li>
                    ✓ Questions are randomized from a pool of {totalQuestions}+
                  </li>
                  <li>✓ Timer continues from where you left off</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-700">Exam Coverage</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {domainStats &&
                Object.entries(domainStats).map(
                  ([domain, stats]: [string, any]) => (
                    <div
                      key={domain}
                      className="bg-white border border-slate-200 rounded-lg p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-primary mb-1">
                        {stats.percentage}%
                      </div>
                      <div className="text-sm text-slate-600">{domain}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        ({stats.count} questions)
                      </div>
                    </div>
                  )
                )}
            </div>
          </div>
          <button
            onClick={handleStart}
            disabled={isAuthenticated && showPayment}
            className="btn-primary w-full mt-8 flex items-center justify-center gap-2 text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {!isAuthenticated ? (
              <>
                <LogIn className="w-6 h-6" />
                Login to Start Simulation
              </>
            ) : !hasLicense || attemptsRemaining <= 0 ? (
              <>
                <Lock className="w-6 h-6" />
                Get License - $19.99 (50% OFF!)
              </>
            ) : hasActiveSession ? (
              <>
                <Play className="w-6 h-6" />
                Resume Exam ({attemptsRemaining} attempt
                {attemptsRemaining !== 1 ? 's' : ''} left)
              </>
            ) : (
              <>
                <Play className="w-6 h-6" />
                Begin New Exam ({attemptsRemaining} attempt
                {attemptsRemaining !== 1 ? 's' : ''} left)
              </>
            )}
          </button>
          {showPayment && isAuthenticated && (
            <StripePaymentModal
              onSuccess={handlePaymentSuccess}
              onClose={() => setShowPayment(false)}
            />
          )}
        </motion.div>
      </div>
    </div>
  )
}
