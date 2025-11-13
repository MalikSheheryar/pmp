'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Send,
  Clock,
  CheckCircle,
  XCircle,
  BookOpen,
  AlertTriangle,
} from 'lucide-react'
import { fetchQuestionsFromSanity } from '@/lib/sanity-client'
import {
  getOrCreateSession,
  updateSessionProgress,
  completeSession,
  abandonSession,
  saveExamResult, // Add this
} from '@/lib/exam-session-manager'
import { gradeQuiz } from '@/lib/quiz-grader' // Add this import
import { useAuth } from '@/context/auth-context'
interface QuizRunnerProps {
  config: {
    questionCount: number
    domains: string[]
  }
  mode: 'practice' | 'simulation'
  onComplete: () => void
}

export default function QuizRunner({
  config,
  mode,
  onComplete,
}: QuizRunnerProps) {
  const router = useRouter()
  const { user, refreshLicense } = useAuth()

  const [sessionId, setSessionId] = useState<string | null>(null)
  const [questions, setQuestions] = useState<any[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [timeLeft, setTimeLeft] = useState(mode === 'simulation' ? 13800 : 0)
  const [submitted, setSubmitted] = useState(false)
  const [showExplanation, setShowExplanation] = useState<
    Record<string, boolean>
  >({})
  const [isResuming, setIsResuming] = useState(false)

  const progressUpdateTimer = useRef<NodeJS.Timeout | null>(null)

  // Load or resume session
  useEffect(() => {
    const initializeSession = async () => {
      if (!user) {
        alert('User not found. Please login again.')
        router.push('/login')
        return
      }

      try {
        setLoading(true)

        // Fetch questions from Sanity with better randomization
        const fetchedQuestions = await fetchQuestionsFromSanity(
          config.questionCount,
          config.domains
        )

        if (fetchedQuestions.length === 0) {
          alert('No questions available for selected criteria.')
          onComplete()
          return
        }

        // Get or create session
        const sessionState = await getOrCreateSession(
          user.id,
          mode,
          fetchedQuestions,
          config
        )

        setSessionId(sessionState.sessionId)
        setQuestions(sessionState.questions)
        setCurrentIndex(sessionState.currentIndex)
        setAnswers(sessionState.answers)
        setFlagged(new Set(sessionState.flagged))

        if (sessionState.timeRemaining !== null) {
          setTimeLeft(sessionState.timeRemaining)
        }

        // Check if resuming
        if (
          sessionState.currentIndex > 0 ||
          Object.keys(sessionState.answers).length > 0
        ) {
          setIsResuming(true)
          setTimeout(() => setIsResuming(false), 3000)
        }

        console.log('[QuizRunner] Session initialized:', sessionState.sessionId)
      } catch (error) {
        console.error('[QuizRunner] Error initializing session:', error)
        alert('Failed to load exam. Please try again.')
        onComplete()
      } finally {
        setLoading(false)
      }
    }

    initializeSession()

    // Cleanup on unmount
    return () => {
      if (progressUpdateTimer.current) {
        clearTimeout(progressUpdateTimer.current)
      }
    }
  }, [user, config, mode])

  // Timer for simulation mode
  useEffect(() => {
    if (mode === 'simulation' && timeLeft > 0 && !submitted && sessionId) {
      const timer = setTimeout(() => {
        const newTime = timeLeft - 1
        setTimeLeft(newTime)

        // Save time every 10 seconds
        if (newTime % 10 === 0) {
          updateSessionProgress(sessionId, { timeRemaining: newTime })
        }
      }, 1000)

      return () => clearTimeout(timer)
    }
  }, [timeLeft, mode, submitted, sessionId])

  // Auto-save progress - save immediately on navigation
  useEffect(() => {
    if (!sessionId || loading) return

    // Save immediately when currentIndex changes (user navigated)
    updateSessionProgress(sessionId, {
      currentIndex,
      answers,
      flagged: Array.from(flagged),
      timeRemaining: mode === 'simulation' ? timeLeft : null,
    })
  }, [sessionId, currentIndex, loading]) // Save on index change

  // Auto-save answers and flags with debounce
  useEffect(() => {
    if (!sessionId || loading) return

    // Debounced save for answers/flags
    if (progressUpdateTimer.current) {
      clearTimeout(progressUpdateTimer.current)
    }

    progressUpdateTimer.current = setTimeout(() => {
      updateSessionProgress(sessionId, {
        currentIndex,
        answers,
        flagged: Array.from(flagged),
        timeRemaining: mode === 'simulation' ? timeLeft : null,
      })
    }, 1000) // Save after 1 second of inactivity

    return () => {
      if (progressUpdateTimer.current) {
        clearTimeout(progressUpdateTimer.current)
      }
    }
  }, [sessionId, answers, flagged, timeLeft, mode, loading])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-700 font-medium">
            {isResuming ? 'Resuming your exam...' : 'Loading your questions...'}
          </p>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            No Questions Found
          </h2>
          <p className="text-slate-600 mb-6">
            No questions available for the selected criteria.
          </p>
          <button
            onClick={() => router.back()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]
  const isMultiChoice = currentQuestion.type === 'multi'
  const userAnswer = answers[currentQuestion.id || currentQuestion._id]
  const hasAnswered =
    userAnswer !== undefined &&
    (Array.isArray(userAnswer) ? userAnswer.length > 0 : true)
  const isExplanationVisible =
    showExplanation[currentQuestion.id || currentQuestion._id] || false

  const checkAnswer = (choice: string) => {
    if (!hasAnswered || mode === 'simulation') return null

    const correctAnswers = Array.isArray(currentQuestion.correct)
      ? currentQuestion.correct
      : [currentQuestion.correct]

    return correctAnswers.includes(choice)
  }

  const isAnswerCorrect = () => {
    if (!hasAnswered) return null

    const correctAnswers = Array.isArray(currentQuestion.correct)
      ? currentQuestion.correct
      : [currentQuestion.correct]

    if (isMultiChoice) {
      const userAnswerArray = userAnswer || []
      return (
        correctAnswers.length === userAnswerArray.length &&
        correctAnswers.every((ans: string) => userAnswerArray.includes(ans))
      )
    }

    return correctAnswers.includes(userAnswer)
  }

  const handleAnswerChange = (choice: string) => {
    const questionId = currentQuestion.id || currentQuestion._id

    if (isMultiChoice) {
      const currentAnswers = userAnswer || []
      const newAnswers = {
        ...answers,
        [questionId]: currentAnswers.includes(choice)
          ? currentAnswers.filter((a: string) => a !== choice)
          : [...currentAnswers, choice],
      }
      setAnswers(newAnswers)
    } else {
      setAnswers({
        ...answers,
        [questionId]: choice,
      })
    }

    // In practice mode, show explanation immediately after answering
    if (mode === 'practice' && !isExplanationVisible) {
      setTimeout(() => {
        setShowExplanation({
          ...showExplanation,
          [questionId]: true,
        })
      }, 300)
    }
  }

  const handleToggleFlag = () => {
    const questionId = currentQuestion.id || currentQuestion._id
    const newFlagged = new Set(flagged)
    if (newFlagged.has(questionId)) {
      newFlagged.delete(questionId)
    } else {
      newFlagged.add(questionId)
    }
    setFlagged(newFlagged)
  }

  const handleSubmit = async () => {
    if (!user || !sessionId) {
      alert('Session error. Please try again.')
      return
    }

    // Confirm submission
    const answeredCount = Object.keys(answers).length
    const unansweredCount = questions.length - answeredCount

    if (unansweredCount > 0) {
      const confirmed = window.confirm(
        `You have ${unansweredCount} unanswered question(s). Are you sure you want to submit?`
      )
      if (!confirmed) return
    }

    setSubmitted(true)

    try {
      // Complete session and consume attempt (if simulation)
      const success = await completeSession(sessionId, user.id, mode)

      if (!success && mode === 'simulation') {
        alert(
          'Unable to submit exam. No attempts remaining or license expired.'
        )
        onComplete()
        return
      }

      // Calculate results
      const results = gradeQuiz(questions, answers)

      // ADD THIS: Save exam result for future review
      await saveExamResult(user.id, sessionId, mode, questions, answers, {
        score: results.percentage,
        correctCount: results.correct,
        incorrectCount: results.incorrect,
        totalQuestions: results.total,
        timeTaken: mode === 'simulation' ? 13800 - timeLeft : 0,
        domainResults: results.domainResults,
      })

      console.log('[QuizRunner] Exam submitted and result saved successfully')

      // Prepare results query params
      const queryParams = new URLSearchParams({
        questions: encodeURIComponent(JSON.stringify(questions)),
        answers: encodeURIComponent(JSON.stringify(answers)),
        totalTime: String(mode === 'simulation' ? 13800 - timeLeft : 0),
        mode,
      })

      // Refresh license to update UI
      await refreshLicense()

      // Navigate to results
      setTimeout(() => {
        router.push(`/results?${queryParams}`)
      }, 1000)
    } catch (error) {
      console.error('[QuizRunner] Error submitting exam:', error)
      alert('Failed to submit exam. Please try again.')
      setSubmitted(false)
    }
  }

  const handlePrevious = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1))
  }

  const handleNext = () => {
    setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1))
  }

  const getChoiceClassName = (key: string) => {
    const questionId = currentQuestion.id || currentQuestion._id
    const isSelected = isMultiChoice
      ? userAnswer?.includes(key)
      : userAnswer === key

    const answerStatus = checkAnswer(key)

    if (mode === 'practice' && hasAnswered && isExplanationVisible) {
      if (answerStatus === true) {
        return 'border-green-500 bg-green-50'
      } else if (answerStatus === false && isSelected) {
        return 'border-red-500 bg-red-50'
      }
    }

    if (isSelected) {
      return 'border-blue-600 bg-blue-50 shadow-sm'
    }

    return 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
  }

  const answeredCount = Object.keys(answers).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Resuming notification */}
        {isResuming && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 bg-blue-50 border border-blue-200 rounded-xl p-4"
          >
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-semibold text-blue-900">Exam Resumed</p>
                <p className="text-sm text-blue-700">
                  Continuing from question {currentIndex + 1} with{' '}
                  {answeredCount} answered
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Header Progress Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-slate-800">
                Question {currentIndex + 1}{' '}
                <span className="text-slate-400">of</span> {questions.length}
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                {answeredCount} answered
              </span>
            </div>
            {mode === 'simulation' && (
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg">
                <Clock className="w-5 h-5 text-slate-600" />
                <span className="text-lg font-mono font-bold text-slate-800">
                  {formatTime(timeLeft)}
                </span>
              </div>
            )}
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-6"
          >
            {/* Question Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-semibold">
                    {currentQuestion.domain}
                  </span>
                  {currentQuestion.category && (
                    <span className="text-sm text-slate-500">
                      • {currentQuestion.category}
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
                      Select all that apply
                    </span>
                  </div>
                )}
              </div>
              <button
                onClick={handleToggleFlag}
                className={`flex-shrink-0 p-3 rounded-xl transition-all ${
                  flagged.has(currentQuestion.id || currentQuestion._id)
                    ? 'bg-amber-100 text-amber-600 shadow-sm'
                    : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                }`}
                title={
                  flagged.has(currentQuestion.id || currentQuestion._id)
                    ? 'Unflag question'
                    : 'Flag for review'
                }
              >
                <Flag
                  className="w-5 h-5"
                  fill={
                    flagged.has(currentQuestion.id || currentQuestion._id)
                      ? 'currentColor'
                      : 'none'
                  }
                />
              </button>
            </div>

            {/* Answer Choices */}
            <div className="space-y-3 mb-6">
              {Object.entries(currentQuestion.choices).map(
                ([key, value]: [string, any]) => {
                  const answerStatus = checkAnswer(key)
                  const isSelected = isMultiChoice
                    ? userAnswer?.includes(key)
                    : userAnswer === key

                  return (
                    <label
                      key={key}
                      className={`block p-5 rounded-xl border-2 cursor-pointer transition-all ${getChoiceClassName(key)}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex items-center h-6">
                          <input
                            type={isMultiChoice ? 'checkbox' : 'radio'}
                            name={currentQuestion.id || currentQuestion._id}
                            value={key}
                            checked={isSelected}
                            onChange={() => handleAnswerChange(key)}
                            className="w-5 h-5 text-blue-600 border-2 border-slate-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded cursor-pointer"
                          />
                        </div>
                        <div className="flex-1 flex items-start gap-3">
                          <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-slate-100 text-slate-700 rounded-lg font-bold text-sm">
                            {key}
                          </span>
                          <span className="text-slate-700 leading-relaxed pt-1">
                            {value}
                          </span>
                        </div>
                        {mode === 'practice' &&
                          hasAnswered &&
                          isExplanationVisible &&
                          answerStatus !== null && (
                            <div className="flex-shrink-0">
                              {answerStatus ? (
                                <CheckCircle className="w-6 h-6 text-green-600" />
                              ) : isSelected ? (
                                <XCircle className="w-6 h-6 text-red-600" />
                              ) : null}
                            </div>
                          )}
                      </div>
                    </label>
                  )
                }
              )}
            </div>

            {/* Explanation Section (Practice Mode Only) */}
            {mode === 'practice' && hasAnswered && isExplanationVisible && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.4 }}
                className="mt-6 pt-6 border-t border-slate-200"
              >
                <div
                  className={`p-6 rounded-xl ${isAnswerCorrect() ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    {isAnswerCorrect() ? (
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    )}
                    <div>
                      <h3
                        className={`font-bold text-lg mb-2 ${isAnswerCorrect() ? 'text-green-800' : 'text-red-800'}`}
                      >
                        {isAnswerCorrect() ? 'Correct!' : 'Incorrect'}
                      </h3>
                      <p className="text-slate-700 leading-relaxed mb-3">
                        <span className="font-semibold">Correct Answer: </span>
                        {Array.isArray(currentQuestion.correct)
                          ? currentQuestion.correct.join(', ')
                          : currentQuestion.correct}
                      </p>
                    </div>
                  </div>

                  {currentQuestion.explanation && (
                    <div className="pl-9">
                      <p className="text-slate-700 leading-relaxed mb-4">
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
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <div className="flex gap-3">
            <button
              onClick={handleNext}
              disabled={currentIndex === questions.length - 1}
              className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>

            {currentIndex === questions.length - 1 && (
              <button
                onClick={handleSubmit}
                disabled={submitted}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
                {submitted ? 'Submitting...' : 'Submit Quiz'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
