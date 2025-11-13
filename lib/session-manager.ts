import { supabase, isSupabaseConfigured } from './supabase-client'

export async function recordPayment(userId: string): Promise<void> {
  try {
    if (!isSupabaseConfigured()) {
      // Local storage mode
      const license = {
        userId,
        attemptsRemaining: 2,
        attemptsUsed: 0,
        expiresAt: new Date(
          Date.now() + 30 * 24 * 60 * 60 * 1000
        ).toISOString(),
        isActive: true,
        createdAt: new Date().toISOString(),
      }
      localStorage.setItem(`pmp_license_${userId}`, JSON.stringify(license))
      return
    }

    // Record payment
    const { error: paymentError } = await supabase.from('payments').insert([
      {
        user_id: userId,
        amount: 10.0,
        status: 'completed',
        created_at: new Date().toISOString(),
      },
    ])

    if (paymentError) throw paymentError

    // Create or update license
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 30)

    const { error: licenseError } = await supabase.from('licenses').insert([
      {
        user_id: userId,
        attempts_remaining: 2,
        expires_at: expiresAt.toISOString(),
        created_at: new Date().toISOString(),
      },
    ])

    if (licenseError) throw licenseError

    console.log('[SessionManager] Payment and license created successfully')
  } catch (error) {
    console.error('[SessionManager] Error recording payment:', error)
    throw error
  }
}

export async function consumeExamAttempt(userId: string): Promise<boolean> {
  try {
    if (!isSupabaseConfigured()) {
      // Local storage mode
      const licenseData = localStorage.getItem(`pmp_license_${userId}`)
      if (!licenseData) return false

      const license = JSON.parse(licenseData)
      if (license.attemptsRemaining <= 0) return false

      license.attemptsRemaining -= 1
      license.attemptsUsed = (license.attemptsUsed || 0) + 1

      if (license.attemptsRemaining === 0) {
        license.isActive = false
      }

      localStorage.setItem(`pmp_license_${userId}`, JSON.stringify(license))
      return true
    }

    // Get active license
    const { data: license, error: fetchError } = await supabase
      .from('licenses')
      .select('*')
      .eq('user_id', userId)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (fetchError || !license) {
      console.error('[SessionManager] No active license found:', fetchError)
      return false
    }

    if (license.attempts_remaining <= 0) {
      console.error('[SessionManager] No attempts remaining')
      return false
    }

    // Decrement attempts
    const { error: updateError } = await supabase
      .from('licenses')
      .update({
        attempts_remaining: license.attempts_remaining - 1,
      })
      .eq('id', license.id)

    if (updateError) {
      console.error('[SessionManager] Error updating license:', updateError)
      return false
    }

    console.log(
      '[SessionManager] Attempt consumed. Remaining:',
      license.attempts_remaining - 1
    )
    return true
  } catch (error) {
    console.error('[SessionManager] Error consuming attempt:', error)
    return false
  }
}

export async function getLicenseInfo(userId: string): Promise<{
  hasLicense: boolean
  attemptsRemaining: number
  attemptsUsed: number
  expiresAt: string | null
} | null> {
  try {
    if (!isSupabaseConfigured()) {
      const licenseData = localStorage.getItem(`pmp_license_${userId}`)
      if (!licenseData) {
        return {
          hasLicense: false,
          attemptsRemaining: 0,
          attemptsUsed: 0,
          expiresAt: null,
        }
      }

      const license = JSON.parse(licenseData)
      const isExpired = new Date(license.expiresAt) <= new Date()

      return {
        hasLicense: license.isActive && !isExpired,
        attemptsRemaining: isExpired ? 0 : license.attemptsRemaining,
        attemptsUsed: license.attemptsUsed || 0,
        expiresAt: license.expiresAt,
      }
    }

    const { data: license, error } = await supabase
      .from('licenses')
      .select('*')
      .eq('user_id', userId)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (error || !license) {
      return {
        hasLicense: false,
        attemptsRemaining: 0,
        attemptsUsed: 0,
        expiresAt: null,
      }
    }

    return {
      hasLicense: license.attempts_remaining > 0,
      attemptsRemaining: license.attempts_remaining,
      attemptsUsed: 2 - license.attempts_remaining,
      expiresAt: license.expires_at,
    }
  } catch (error) {
    console.error('[SessionManager] Error getting license info:', error)
    return null
  }
}

export function updateSimulationProgress(current: number, total: number): void {
  const progress = {
    current,
    total,
    timestamp: Date.now(),
  }
  localStorage.setItem('simulation_progress', JSON.stringify(progress))
}

export function getSimulationProgress(): {
  current: number
  total: number
} | null {
  const data = localStorage.getItem('simulation_progress')
  if (!data) return null

  try {
    return JSON.parse(data)
  } catch {
    return null
  }
}

export function clearSimulationProgress(): void {
  localStorage.removeItem('simulation_progress')
}
