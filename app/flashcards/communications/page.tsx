"use client"

import { useEffect, useState } from "react"
import { getFlashcards } from "@/services/api"
import FlashcardViewer from "@/components/FlashcardViewer"

export default function CommunicationsFlashcardsPage() {
  const [flashcards, setFlashcards] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFlashcards = async () => {
      const cards = await getFlashcards("communications")
      setFlashcards(cards)
      setLoading(false)
    }
    loadFlashcards()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading flashcards...</p>
        </div>
      </div>
    )
  }

  return <FlashcardViewer flashcards={flashcards} title="Communications Management Flashcards" />
}
