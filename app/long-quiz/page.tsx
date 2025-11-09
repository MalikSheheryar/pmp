'use client'

import { useState } from 'react'
import QuizConfigurator from '@/components/QuizConfigurator'
import QuizRunner from '@/components/QuizRunner'

export default function LongQuizPage() {
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizConfig, setQuizConfig] = useState(null)

  const handleStart = (config: any) => {
    setQuizConfig(config)
    setQuizStarted(true)
  }

  const handleComplete = () => {
    setQuizStarted(false)
    setQuizConfig(null)
  }

  if (quizStarted && quizConfig) {
    return (
      <QuizRunner
        config={quizConfig}
        mode="practice"
        onComplete={handleComplete}
      />
    )
  }

  return (
    <QuizConfigurator
      onStart={handleStart}
      minQuestions={50}
      maxQuestions={100}
      title="Long Quiz Configuration"
    />
  )
}
