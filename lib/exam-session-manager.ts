import { supabase, isSupabaseConfigured } from './supabase-client'
import { consumeExamAttempt } from './session-manager'

export interface ExamSession {
  id: string
  userId: string
  mode: 'practice' | 'simulation'
  questions: any[]
  answers: Record<string, any>
  flagged: string[]
  currentIndex: number
  timeRemaining: number | null
  startedAt: string
  lastActivityAt: string
  completedAt: string | null
  isActive: boolean
  config: {
    questionCount: number
    domains: string[]
  }
}

export interface SessionState {
  sessionId: string
  questions: any[]
  answers: Record<string, any>
  flagged: string[]
  currentIndex: number
  timeRemaining: number | null
}

export interface ExamResult {
  id: string
  userId: string
  sessionId: string
  mode: string
  questions: any[]
  answers: Record<string, any>
  score: number
  correctCount: number
  incorrectCount: number
  totalQuestions: number
  timeTaken: number
  domainResults: any[]
  completedAt: string
}

/**
 * Save exam results for future review
 */
export async function saveExamResult(
  userId: string,
  sessionId: string,
  mode: 'practice' | 'simulation',
  questions: any[],
  answers: Record<string, any>,
  results: {
    score: number
    correctCount: number
    incorrectCount: number
    totalQuestions: number
    timeTaken: number
    domainResults: any[]
  }
): Promise<string | null> {
  try {
    const completedAt = new Date().toISOString()

    if (!isSupabaseConfigured()) {
      // Local storage mode
      const resultId = `result_${Date.now()}`
      const examResult: ExamResult = {
        id: resultId,
        userId,
        sessionId,
        mode,
        questions,
        answers,
        score: results.score,
        correctCount: results.correctCount,
        incorrectCount: results.incorrectCount,
        totalQuestions: results.totalQuestions,
        timeTaken: results.timeTaken,
        domainResults: results.domainResults,
        completedAt,
      }

      // Get existing results
      const existingResults = localStorage.getItem(`exam_results_${userId}`)
      const results_array = existingResults ? JSON.parse(existingResults) : []

      // Add new result
      results_array.push(examResult)

      // Save back to localStorage
      localStorage.setItem(
        `exam_results_${userId}`,
        JSON.stringify(results_array)
      )

      console.log('[ExamSession] ✅ Exam result saved locally:', resultId)
      return resultId
    }

    // Save to Supabase
    const { data, error } = await supabase
      .from('exam_results')
      .insert([
        {
          user_id: userId,
          session_id: sessionId,
          mode,
          questions,
          answers,
          score: results.score,
          correct_count: results.correctCount,
          incorrect_count: results.incorrectCount,
          total_questions: results.totalQuestions,
          time_taken: results.timeTaken,
          domain_results: results.domainResults,
          completed_at: completedAt,
        },
      ])
      .select()
      .single()

    if (error) {
      console.error('[ExamSession] ❌ Error saving exam result:', error)
      throw error
    }

    console.log('[ExamSession] ✅ Exam result saved:', data.id)
    return data.id
  } catch (error) {
    console.error('[ExamSession] ❌ Error in saveExamResult:', error)
    return null
  }
}

/**
 * Get all exam results for a user
 */
export async function getUserExamResults(
  userId: string
): Promise<ExamResult[]> {
  try {
    if (!isSupabaseConfigured()) {
      // Local storage mode
      const resultsData = localStorage.getItem(`exam_results_${userId}`)
      if (!resultsData) return []

      const results = JSON.parse(resultsData)
      // Sort by completedAt descending (newest first)
      return results.sort(
        (a: ExamResult, b: ExamResult) =>
          new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
      )
    }

    // Get from Supabase
    const { data, error } = await supabase
      .from('exam_results')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })

    if (error) {
      console.error('[ExamSession] ❌ Error fetching exam results:', error)
      return []
    }

    return data.map((result) => ({
      id: result.id,
      userId: result.user_id,
      sessionId: result.session_id,
      mode: result.mode,
      questions: result.questions,
      answers: result.answers,
      score: result.score,
      correctCount: result.correct_count,
      incorrectCount: result.incorrect_count,
      totalQuestions: result.total_questions,
      timeTaken: result.time_taken,
      domainResults: result.domain_results,
      completedAt: result.completed_at,
    }))
  } catch (error) {
    console.error('[ExamSession] ❌ Error in getUserExamResults:', error)
    return []
  }
}

/**
 * Get a specific exam result by ID
 */
export async function getExamResultById(
  resultId: string,
  userId: string
): Promise<ExamResult | null> {
  try {
    if (!isSupabaseConfigured()) {
      // Local storage mode
      const resultsData = localStorage.getItem(`exam_results_${userId}`)
      if (!resultsData) return null

      const results = JSON.parse(resultsData)
      return results.find((r: ExamResult) => r.id === resultId) || null
    }

    // Get from Supabase
    const { data, error } = await supabase
      .from('exam_results')
      .select('*')
      .eq('id', resultId)
      .eq('user_id', userId)
      .single()

    if (error) {
      console.error('[ExamSession] ❌ Error fetching exam result:', error)
      return null
    }

    return {
      id: data.id,
      userId: data.user_id,
      sessionId: data.session_id,
      mode: data.mode,
      questions: data.questions,
      answers: data.answers,
      score: data.score,
      correctCount: data.correct_count,
      incorrectCount: data.incorrect_count,
      totalQuestions: data.total_questions,
      timeTaken: data.time_taken,
      domainResults: data.domain_results,
      completedAt: data.completed_at,
    }
  } catch (error) {
    console.error('[ExamSession] ❌ Error in getExamResultById:', error)
    return null
  }
}

/**
 * Get or create an exam session
 */
export async function getOrCreateSession(
  userId: string,
  mode: 'practice' | 'simulation',
  questions: any[],
  config: { questionCount: number; domains: string[] }
): Promise<SessionState> {
  try {
    if (!isSupabaseConfigured()) {
      return handleLocalSession(userId, mode, questions, config)
    }

    console.log('[ExamSession] Checking for active session...', {
      userId,
      mode,
    })

    const { data: existingSession, error: fetchError } = await supabase
      .from('exam_sessions')
      .select('*')
      .eq('user_id', userId)
      .eq('mode', mode)
      .eq('is_active', true)
      .is('completed_at', null)
      .order('started_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (fetchError && fetchError.code !== 'PGRST116') {
      console.error('[ExamSession] Error fetching session:', fetchError)
      throw fetchError
    }

    if (existingSession) {
      console.log(
        '[ExamSession] ✅ Resuming existing session:',
        existingSession.id
      )

      const storedQuestions = existingSession.questions || []
      if (storedQuestions.length === 0) {
        console.warn(
          '[ExamSession] ⚠️ No questions stored, using new questions'
        )
        await supabase
          .from('exam_sessions')
          .update({ questions: questions })
          .eq('id', existingSession.id)

        return {
          sessionId: existingSession.id,
          questions: questions,
          answers: existingSession.answers || {},
          flagged: existingSession.flagged || [],
          currentIndex: existingSession.current_index || 0,
          timeRemaining: existingSession.time_remaining,
        }
      }

      return {
        sessionId: existingSession.id,
        questions: storedQuestions,
        answers: existingSession.answers || {},
        flagged: existingSession.flagged || [],
        currentIndex: existingSession.current_index || 0,
        timeRemaining: existingSession.time_remaining,
      }
    }

    console.log('[ExamSession] 🆕 Creating new session...')
    const timeRemaining = mode === 'simulation' ? 13800 : null

    const { data: newSession, error: createError } = await supabase
      .from('exam_sessions')
      .insert([
        {
          user_id: userId,
          mode,
          questions: questions,
          answers: {},
          flagged: [],
          current_index: 0,
          time_remaining: timeRemaining,
          config,
          is_active: true,
          started_at: new Date().toISOString(),
          last_activity_at: new Date().toISOString(),
        },
      ])
      .select()
      .single()

    if (createError) {
      console.error('[ExamSession] ❌ Error creating session:', createError)
      throw createError
    }

    console.log('[ExamSession] ✅ Session created:', newSession.id)
    return {
      sessionId: newSession.id,
      questions,
      answers: {},
      flagged: [],
      currentIndex: 0,
      timeRemaining,
    }
  } catch (error) {
    console.error('[ExamSession] ❌ Error in getOrCreateSession:', error)
    throw error
  }
}

/**
 * Update session progress
 */
export async function updateSessionProgress(
  sessionId: string,
  updates: {
    currentIndex?: number
    answers?: Record<string, any>
    flagged?: string[]
    timeRemaining?: number | null
  }
): Promise<void> {
  try {
    if (!isSupabaseConfigured()) {
      handleLocalProgressUpdate(sessionId, updates)
      return
    }

    const updateData: any = {
      last_activity_at: new Date().toISOString(),
    }

    if (updates.currentIndex !== undefined) {
      updateData.current_index = updates.currentIndex
    }
    if (updates.answers !== undefined) {
      updateData.answers = updates.answers
    }
    if (updates.flagged !== undefined) {
      updateData.flagged = updates.flagged
    }
    if (updates.timeRemaining !== undefined) {
      updateData.time_remaining = updates.timeRemaining
    }

    const { error } = await supabase
      .from('exam_sessions')
      .update(updateData)
      .eq('id', sessionId)

    if (error) {
      console.error('[ExamSession] ❌ Error updating session:', error)
      throw error
    }
  } catch (error) {
    console.error('[ExamSession] ❌ Error in updateSessionProgress:', error)
  }
}

/**
 * Complete session and consume attempt
 */
export async function completeSession(
  sessionId: string,
  userId: string,
  mode: 'practice' | 'simulation'
): Promise<boolean> {
  try {
    if (!isSupabaseConfigured()) {
      handleLocalSessionCompletion(sessionId, userId, mode)
      return true
    }

    console.log('[ExamSession] 🏁 Completing session:', sessionId)

    const { error: updateError } = await supabase
      .from('exam_sessions')
      .update({
        completed_at: new Date().toISOString(),
        is_active: false,
      })
      .eq('id', sessionId)

    if (updateError) {
      console.error('[ExamSession] ❌ Error completing session:', updateError)
      throw updateError
    }

    if (mode === 'simulation') {
      console.log('[ExamSession] 🎫 Consuming exam attempt...')
      const attemptConsumed = await consumeExamAttempt(userId)

      if (!attemptConsumed) {
        console.error('[ExamSession] ❌ Failed to consume attempt')
        return false
      }

      console.log('[ExamSession] ✅ Attempt consumed successfully')
    }

    console.log('[ExamSession] ✅ Session completed successfully')
    return true
  } catch (error) {
    console.error('[ExamSession] ❌ Error in completeSession:', error)
    return false
  }
}

/**
 * Abandon a session without consuming attempt
 */
export async function abandonSession(sessionId: string): Promise<void> {
  try {
    if (!isSupabaseConfigured()) {
      const keys = Object.keys(localStorage)
      for (const key of keys) {
        if (key.includes('exam_session')) {
          try {
            const session = JSON.parse(localStorage.getItem(key) || '{}')
            if (session.sessionId === sessionId) {
              localStorage.removeItem(key)
              console.log('[ExamSession] 🗑️ Local session abandoned')
              return
            }
          } catch (e) {
            // Skip invalid JSON
          }
        }
      }
      return
    }

    console.log('[ExamSession] 🗑️ Abandoning session:', sessionId)

    const { error } = await supabase
      .from('exam_sessions')
      .update({
        is_active: false,
      })
      .eq('id', sessionId)

    if (error) {
      console.error('[ExamSession] ❌ Error abandoning session:', error)
      throw error
    }

    console.log('[ExamSession] ✅ Session abandoned')
  } catch (error) {
    console.error('[ExamSession] ❌ Error in abandonSession:', error)
  }
}

// Local storage helper functions
function handleLocalSession(
  userId: string,
  mode: string,
  questions: any[],
  config: any
): SessionState {
  const sessionKey = `exam_session_${userId}_${mode}`
  const existingData = localStorage.getItem(sessionKey)

  if (existingData) {
    try {
      const session = JSON.parse(existingData)
      console.log('[ExamSession] ✅ Resuming local session')
      return {
        sessionId: session.sessionId,
        questions: session.questions,
        answers: session.answers || {},
        flagged: session.flagged || [],
        currentIndex: session.currentIndex || 0,
        timeRemaining: session.timeRemaining,
      }
    } catch (error) {
      console.error('[ExamSession] ❌ Error parsing local session:', error)
      localStorage.removeItem(sessionKey)
    }
  }

  const sessionId = `local_${Date.now()}`
  const newSession = {
    sessionId,
    questions,
    answers: {},
    flagged: [],
    currentIndex: 0,
    timeRemaining: mode === 'simulation' ? 13800 : null,
    config,
  }

  localStorage.setItem(sessionKey, JSON.stringify(newSession))
  console.log('[ExamSession] ✅ Local session created')
  return newSession
}

function handleLocalProgressUpdate(sessionId: string, updates: any): void {
  const keys = Object.keys(localStorage)

  for (const key of keys) {
    if (key.includes('exam_session')) {
      try {
        const session = JSON.parse(localStorage.getItem(key) || '{}')
        if (session.sessionId === sessionId) {
          const updated = { ...session, ...updates }
          localStorage.setItem(key, JSON.stringify(updated))
          break
        }
      } catch (error) {
        console.error('[ExamSession] ❌ Error updating local session:', error)
      }
    }
  }
}

function handleLocalSessionCompletion(
  sessionId: string,
  userId: string,
  mode: string
): void {
  const sessionKey = `exam_session_${userId}_${mode}`
  localStorage.removeItem(sessionKey)
  console.log('[ExamSession] ✅ Local session completed and cleared')
}
