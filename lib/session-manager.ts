// Session management with Supabase + localStorage fallback
// Tracks: PMP exam payments, attempt counts, progress

import { supabase, isSupabaseConfigured } from '@/lib/supabase-client'

interface SessionData {
  pmpLicenseExpiry: number | null
  attemptsUsed: number
  totalAttempts: number
  currentProgress: {
    questionIndex: number
    totalQuestions: number
    lastUpdated: number
  } | null
}

const SESSION_KEY = 'pmp_exam_session'
const LICENSE_DURATION = 30 * 24 * 60 * 60 * 1000 // 30 days

export function getSessionStatus() {
  try {
    const stored = localStorage.getItem(SESSION_KEY)
    const data: SessionData = stored ? JSON.parse(stored) : getDefaultSession()

    const now = Date.now()
    const licenseNotExpired =
      data.pmpLicenseExpiry !== null && data.pmpLicenseExpiry > now
    const attemptsRemaining = data.totalAttempts - data.attemptsUsed

    // License is active ONLY if not expired AND has attempts remaining
    const hasActiveLicense = licenseNotExpired && attemptsRemaining > 0

    return {
      hasActiveLicense,
      attemptsRemaining: Math.max(0, attemptsRemaining),
      attemptsUsed: data.attemptsUsed,
      licenseExpiry: data.pmpLicenseExpiry,
      progress: data.currentProgress,
    }
  } catch (error) {
    console.error('Error reading session:', error)
    return {
      hasActiveLicense: false,
      attemptsRemaining: 0,
      attemptsUsed: 0,
      licenseExpiry: null,
      progress: null,
    }
  }
}

export async function recordPayment(userId: string) {
  try {
    console.log('[SessionManager] Recording payment for user:', userId)

    // Always update localStorage first
    const data = getDefaultSession()
    data.pmpLicenseExpiry = Date.now() + LICENSE_DURATION
    data.attemptsUsed = 0
    data.totalAttempts = 2
    localStorage.setItem(SESSION_KEY, JSON.stringify(data))
    console.log('[SessionManager] LocalStorage updated')

    // If Supabase is configured, create/update license in database
    if (isSupabaseConfigured()) {
      const expiresAt = new Date(Date.now() + LICENSE_DURATION).toISOString()

      console.log('[SessionManager] Creating Supabase license...')

      // Check if license already exists
      const { data: existingLicense } = await supabase
        .from('licenses')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (existingLicense) {
        // Update existing license
        const { error: updateError } = await supabase
          .from('licenses')
          .update({
            attempts_remaining: 2,
            expires_at: expiresAt,
          })
          .eq('user_id', userId)

        if (updateError) {
          console.error('[SessionManager] Error updating license:', updateError)
          throw updateError
        }
        console.log('[SessionManager] License updated in Supabase')
      } else {
        // Create new license
        const { error: insertError } = await supabase.from('licenses').insert([
          {
            user_id: userId,
            attempts_remaining: 2,
            expires_at: expiresAt,
            created_at: new Date().toISOString(),
          },
        ])

        if (insertError) {
          console.error('[SessionManager] Error creating license:', insertError)
          throw insertError
        }
        console.log('[SessionManager] License created in Supabase')
      }

      // Record payment transaction
      const { error: paymentError } = await supabase.from('payments').insert([
        {
          user_id: userId,
          amount: 10.0,
          status: 'completed',
          created_at: new Date().toISOString(),
        },
      ])

      if (paymentError) {
        console.error('[SessionManager] Error recording payment:', paymentError)
        // Don't throw - license is created, payment record is optional
      } else {
        console.log('[SessionManager] Payment recorded in Supabase')
      }
    }

    console.log('[SessionManager] Payment processing complete')
  } catch (error) {
    console.error('[SessionManager] Error recording payment:', error)
    throw error
  }
}

export function updateSimulationProgress(
  currentQuestionIndex: number,
  totalQuestions: number
) {
  try {
    const stored = localStorage.getItem(SESSION_KEY)
    const data: SessionData = stored ? JSON.parse(stored) : getDefaultSession()

    data.currentProgress = {
      questionIndex: currentQuestionIndex,
      totalQuestions,
      lastUpdated: Date.now(),
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('Error updating progress:', error)
  }
}

export async function recordExamCompletion(userId?: string) {
  try {
    console.log('[SessionManager] Recording exam completion for user:', userId)

    // Update localStorage
    const stored = localStorage.getItem(SESSION_KEY)
    const data: SessionData = stored ? JSON.parse(stored) : getDefaultSession()

    if (data.attemptsUsed < data.totalAttempts) {
      data.attemptsUsed += 1
      data.currentProgress = null // Clear progress after completion
      localStorage.setItem(SESSION_KEY, JSON.stringify(data))
      console.log(
        '[SessionManager] Attempts used:',
        data.attemptsUsed,
        '/',
        data.totalAttempts
      )
    }

    // Update Supabase if configured and userId provided
    if (isSupabaseConfigured() && userId) {
      const { data: license, error: fetchError } = await supabase
        .from('licenses')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (!fetchError && license) {
        const newAttemptsRemaining = Math.max(
          0,
          (license.attempts_remaining || 0) - 1
        )

        const { error: updateError } = await supabase
          .from('licenses')
          .update({
            attempts_remaining: newAttemptsRemaining,
          })
          .eq('user_id', userId)

        if (updateError) {
          console.error('Error updating license attempts:', updateError)
        } else {
          console.log(
            '[SessionManager] License attempts decremented in Supabase. Remaining:',
            newAttemptsRemaining
          )
        }
      }
    }
  } catch (error) {
    console.error('Error recording completion:', error)
  }
}

function getDefaultSession(): SessionData {
  return {
    pmpLicenseExpiry: null,
    attemptsUsed: 0,
    totalAttempts: 2,
    currentProgress: null,
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch (error) {
    console.error('Error clearing session:', error)
  }
}
