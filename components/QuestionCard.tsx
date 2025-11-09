"use client"
import { CheckCircle, XCircle, BookOpen } from "lucide-react"

interface QuestionCardProps {
  question: any
  answer: any
  onAnswer: (answer: any) => void
  showFeedback: boolean
}

export default function QuestionCard({ question, answer, onAnswer, showFeedback }: QuestionCardProps) {
  const isMultiChoice = question.type === "multi"
  const isAnswered = answer !== undefined

  const isSelected = (choice: string) => {
    if (isMultiChoice) {
      return answer?.includes(choice)
    }
    return answer === choice
  }

  const isCorrect = isAnswered && JSON.stringify(answer) === JSON.stringify(question.correct)

  const handleChoice = (choice: string) => {
    if (isMultiChoice) {
      const newAnswer = isSelected(choice) ? answer.filter((c: string) => c !== choice) : [...(answer || []), choice]
      onAnswer(newAnswer)
    } else {
      onAnswer(choice)
    }
  }

  const getChoiceStyle = (choice: string) => {
    if (!isAnswered) {
      return "border-slate-200 bg-white hover:border-secondary hover:bg-secondary/5"
    }

    const isCorrectChoice = question.correct.includes(choice)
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
    <div>
      {/* Question */}
      <div className="mb-6">
        <div className="flex items-start gap-3 mb-4">
          <span className="text-sm font-semibold text-slate-500 mt-1">Q{question.id}</span>
          <p className="text-lg text-slate-800 leading-relaxed">{question.stem}</p>
        </div>
        {isMultiChoice && <p className="text-sm text-secondary font-medium">Multiple answers required</p>}
      </div>

      {/* Choices */}
      <div className="space-y-3 mb-6">
        {Object.entries(question.choices).map(([key, value]: [string, any]) => (
          <button
            key={key}
            onClick={() => handleChoice(key)}
            disabled={isAnswered && showFeedback}
            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${getChoiceStyle(key)} ${
              isAnswered && showFeedback ? "cursor-default" : "cursor-pointer"
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="font-semibold text-slate-700 flex-shrink-0">{key}.</span>
              <span className="text-slate-700 flex-1">{value}</span>
              {showFeedback && isAnswered && question.correct.includes(key) && (
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              )}
              {showFeedback && isAnswered && isSelected(key) && !question.correct.includes(key) && (
                <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Feedback */}
      {showFeedback && isAnswered && (
        <div
          className={`rounded-lg p-4 ${
            isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
          }`}
        >
          <div className="flex items-start gap-3 mb-3">
            {isCorrect ? (
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : (
              <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
            )}
            <div>
              <h3 className={`font-semibold ${isCorrect ? "text-green-900" : "text-red-900"} mb-2`}>
                {isCorrect ? "Correct!" : "Incorrect"}
              </h3>
              <p className={`text-sm ${isCorrect ? "text-green-800" : "text-red-800"} mb-2`}>
                <strong>Explanation:</strong> {question.explanation}
              </p>
            </div>
          </div>
          {question.references && (
            <div className="flex items-start gap-2 pt-3 border-t border-slate-200">
              <BookOpen className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600">
                <strong>Reference:</strong> {question.references}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
