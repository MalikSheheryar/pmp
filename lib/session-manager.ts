// Session management without database - uses localStorage
// Tracks: PMP exam payments, attempt counts, progress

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
    const hasActiveLicense =
      data.pmpLicenseExpiry !== null && data.pmpLicenseExpiry > now
    const attemptsRemaining = hasActiveLicense
      ? data.totalAttempts - data.attemptsUsed
      : 0

    return {
      hasActiveLicense,
      attemptsRemaining,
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

export function recordPayment() {
  try {
    const data = getDefaultSession()
    data.pmpLicenseExpiry = Date.now() + LICENSE_DURATION
    data.attemptsUsed = 0
    data.totalAttempts = 2
    localStorage.setItem(SESSION_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('Error recording payment:', error)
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

export function recordExamCompletion() {
  try {
    const stored = localStorage.getItem(SESSION_KEY)
    const data: SessionData = stored ? JSON.parse(stored) : getDefaultSession()

    if (data.attemptsUsed < data.totalAttempts) {
      data.attemptsUsed += 1
      data.currentProgress = null // Clear progress after completion
      localStorage.setItem(SESSION_KEY, JSON.stringify(data))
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
