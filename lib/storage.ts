const STORAGE_PREFIX = "pmp_practice_"

export const saveQuizProgress = (mode: string, data: any) => {
  try {
    const key = `${STORAGE_PREFIX}${mode}_progress`
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error("Error saving quiz progress:", error)
  }
}

export const loadQuizProgress = (mode: string) => {
  try {
    const key = `${STORAGE_PREFIX}${mode}_progress`
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error("Error loading quiz progress:", error)
    return null
  }
}

export const clearQuizProgress = (mode: string) => {
  try {
    const key = `${STORAGE_PREFIX}${mode}_progress`
    localStorage.removeItem(key)
  } catch (error) {
    console.error("Error clearing quiz progress:", error)
  }
}

export const saveUserPreferences = (preferences: any) => {
  try {
    const key = `${STORAGE_PREFIX}preferences`
    localStorage.setItem(key, JSON.stringify(preferences))
  } catch (error) {
    console.error("Error saving preferences:", error)
  }
}

export const loadUserPreferences = () => {
  try {
    const key = `${STORAGE_PREFIX}preferences`
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error("Error loading preferences:", error)
    return null
  }
}
