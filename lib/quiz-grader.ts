// Quiz grading logic

export interface DomainResult {
  domain: string
  correct: number
  total: number
  percentage: number
}

export function gradeQuiz(questions: any[], answers: Record<string, any>) {
  let correct = 0
  const domainScores: Record<string, { correct: number; total: number }> = {}

  questions.forEach((question) => {
    const userAnswer = answers[question.id]
    const isCorrect = checkAnswer(userAnswer, question.correct)

    if (isCorrect) {
      correct++
    }

    if (!domainScores[question.domain]) {
      domainScores[question.domain] = { correct: 0, total: 0 }
    }
    domainScores[question.domain].total++
    if (isCorrect) {
      domainScores[question.domain].correct++
    }
  })

  const domainResults: DomainResult[] = Object.entries(domainScores).map(
    ([domain, scores]) => ({
      domain,
      ...scores,
      percentage: (scores.correct / scores.total) * 100,
    })
  )

  return {
    correct,
    incorrect: questions.length - correct,
    total: questions.length,
    percentage: (correct / questions.length) * 100,
    domainResults,
  }
}

function checkAnswer(
  userAnswer: any,
  correctAnswer: string | string[]
): boolean {
  if (!userAnswer) return false

  const correct = Array.isArray(correctAnswer) ? correctAnswer : [correctAnswer]
  const user = Array.isArray(userAnswer) ? userAnswer : [userAnswer]

  if (user.length !== correct.length) return false
  return (
    user.every((a) => correct.includes(a)) &&
    correct.every((c) => user.includes(c))
  )
}
