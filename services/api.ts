import {
  questions,
  integrationFlashcards,
  scopeFlashcards,
  scheduleFlashcards,
  costFlashcards,
  qualityFlashcards,
  resourceFlashcards,
  communicationsFlashcards,
  riskFlashcards,
  procurementFlashcards,
  stakeholderFlashcards,
} from "@/data/mockData"

export const getQuestions = async (count: number, domain: string) => {
  await new Promise((resolve) => setTimeout(resolve, 500))

  const filtered = domain === "all" ? questions : questions.filter((q) => q.domain === domain)

  const shuffled = [...filtered].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

export const createQuiz = async (config: any) => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return {
    id: Date.now(),
    config,
    createdAt: new Date().toISOString(),
  }
}

export const gradeQuiz = (questions: any[], answers: any) => {
  let correct = 0
  let incorrect = 0
  const domainResults: any = {}

  questions.forEach((question) => {
    const userAnswer = answers[question.id]
    const isCorrect = JSON.stringify(userAnswer) === JSON.stringify(question.correct)

    if (isCorrect) {
      correct++
    } else {
      incorrect++
    }

    if (!domainResults[question.domain]) {
      domainResults[question.domain] = { correct: 0, total: 0 }
    }
    domainResults[question.domain].total++
    if (isCorrect) {
      domainResults[question.domain].correct++
    }
  })

  Object.keys(domainResults).forEach((domain) => {
    const data = domainResults[domain]
    data.percentage = (data.correct / data.total) * 100
  })

  return {
    correct,
    incorrect,
    total: questions.length,
    percentage: (correct / questions.length) * 100,
    domainResults,
  }
}

export const getFlashcards = async (knowledgeArea: string) => {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const flashcardMap: any = {
    integration: integrationFlashcards,
    scope: scopeFlashcards,
    schedule: scheduleFlashcards,
    cost: costFlashcards,
    quality: qualityFlashcards,
    resources: resourceFlashcards,
    communications: communicationsFlashcards,
    risk: riskFlashcards,
    procurement: procurementFlashcards,
    stakeholder: stakeholderFlashcards,
  }

  return flashcardMap[knowledgeArea] || []
}
