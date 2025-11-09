"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Home, CheckCircle, XCircle, BookOpen } from "lucide-react"

export default function ReviewPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [currentIndex, setCurrentIndex] = useState(0)

  const questionsData = searchParams.get("questions")
  const answersData = searchParams.get("answers")

  if (!questionsData || !answersData) {
    router.push("/")
    return null
  }

  let questions, answers
  try {
    questions = JSON.parse(decodeURIComponent(questionsData))
    answers = JSON.parse(decodeURIComponent(answersData))
  } catch (error) {
    router.push("/")
    return null
  }

  const currentQuestion = questions[currentIndex]
  const userAnswer = answers[currentQuestion.id]
  const isCorrect = JSON.stringify(userAnswer) === JSON.stringify(currentQuestion.correct)
  const isMultiChoice = currentQuestion.type === "multi"

  const isSelected = (choice: string) => {
    if (isMultiChoice) {
      return userAnswer?.includes(choice)
    }
    return userAnswer === choice
  }

  const getChoiceStyle = (choice: string) => {
    const isCorrectChoice = currentQuestion.correct.includes(choice)
    const isSelectedChoice = isSelected(choice)

    if (isCorrectChoice && isSelectedChoice) {
      return "border-green-500 bg-green-50"
    }
    if (isCorrectChoice) {
      return "border-green-500 bg-green-50"
    }
    if (isSelectedChoice) {
      return "border-red-500 bg-red-50"
    }
    return "border-slate-200 bg-white"
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="card mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-primary">Answer Review</h1>
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span className="text-xs text-slate-500 uppercase tracking-wide">{currentQuestion.domain}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 mt-4">
            <div
              className="bg-secondary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <div className="mb-6">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-sm font-semibold text-slate-500 mt-1">Q{currentQuestion.id}</span>
                <p className="text-lg text-slate-800 leading-relaxed">{currentQuestion.stem}</p>
              </div>
              {isMultiChoice && <p className="text-sm text-secondary font-medium">Multiple answers required</p>}
            </div>

            <div className="space-y-3 mb-6">
              {Object.entries(currentQuestion.choices).map(([key, value]: [string, any]) => (
                <div key={key} className={`p-4 rounded-lg border-2 transition-all ${getChoiceStyle(key)}`}>
                  <div className="flex items-start gap-3">
                    <span className="font-semibold text-slate-700 flex-shrink-0">{key}.</span>
                    <span className="text-slate-700 flex-1">{value}</span>
                    {currentQuestion.correct.includes(key) && (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    )}
                    {isSelected(key) && !currentQuestion.correct.includes(key) && (
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`rounded-lg p-4 ${isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
            >
              <div className="flex items-start gap-3 mb-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                )}
                <div>
                  <h3 className={`font-semibold ${isCorrect ? "text-green-900" : "text-red-900"} mb-2`}>
                    {isCorrect ? "Your answer was correct" : "Your answer was incorrect"}
                  </h3>
                  <p className={`text-sm ${isCorrect ? "text-green-800" : "text-red-800"} mb-2`}>
                    <strong>Explanation:</strong> {currentQuestion.explanation}
                  </p>
                </div>
              </div>
              {currentQuestion.references && (
                <div className="flex items-start gap-2 pt-3 border-t border-slate-200">
                  <BookOpen className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600">
                    <strong>Reference:</strong> {currentQuestion.references}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center mt-6">
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
            disabled={currentIndex === questions.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
