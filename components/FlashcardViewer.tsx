"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react"

interface FlashcardViewerProps {
  flashcards: any[]
  title: string
}

export default function FlashcardViewer({ flashcards, title }: FlashcardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault()
        setIsFlipped(!isFlipped)
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex(Math.max(0, currentIndex - 1))
        setIsFlipped(false)
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex(Math.min(flashcards.length - 1, currentIndex + 1))
        setIsFlipped(false)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [currentIndex, isFlipped, flashcards.length])

  if (flashcards.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600">No flashcards available</p>
        </div>
      </div>
    )
  }

  const currentCard = flashcards[currentIndex]

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl font-bold text-primary mb-8 text-center">{title}</h1>

          {/* Progress */}
          <div className="card mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-slate-700">
                Card {currentIndex + 1} of {flashcards.length}
              </span>
              <button
                onClick={() => {
                  setCurrentIndex(0)
                  setIsFlipped(false)
                }}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-secondary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
              />
            </div>
          </div>

          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="h-64 cursor-pointer mb-8"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.5 }}
              style={{
                transformStyle: "preserve-3d",
              }}
              className="w-full h-full"
            >
              {/* Front side - Question */}
              <div
                className="w-full h-full rounded-xl shadow-lg p-8 flex flex-col items-center justify-center text-center bg-white border-2 border-slate-200 text-slate-800"
                style={{
                  backfaceVisibility: "hidden",
                }}
              >
                <p className="text-sm font-semibold opacity-75 mb-4">Question</p>
                <p className="text-xl font-semibold leading-relaxed">{currentCard.question}</p>
              </div>

              {/* Back side - Answer */}
              <div
                className="w-full h-full rounded-xl shadow-lg p-8 flex flex-col items-center justify-center text-center bg-secondary text-white absolute top-0 left-0"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <p className="text-sm font-semibold opacity-75 mb-4">Answer</p>
                <p className="text-xl font-semibold leading-relaxed">{currentCard.answer}</p>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={() => {
                setCurrentIndex(Math.max(0, currentIndex - 1))
                setIsFlipped(false)
              }}
              disabled={currentIndex === 0}
              className="flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-6 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
            >
              {isFlipped ? "Show Question" : "Show Answer"}
            </button>

            <button
              onClick={() => {
                setCurrentIndex(Math.min(flashcards.length - 1, currentIndex + 1))
                setIsFlipped(false)
              }}
              disabled={currentIndex === flashcards.length - 1}
              className="flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Keyboard Hints */}
          <div className="mt-8 p-4 bg-slate-100 rounded-lg text-center text-sm text-slate-600">
            <p>
              💡 Keyboard shortcuts: <strong>Space</strong> to flip • <strong>← →</strong> to navigate
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
