'use client'

import type React from 'react'
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '@/lib/supabase-client'
import { getLicenseInfo } from '@/lib/session-manager'

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
  hasLicense: boolean
  attemptsRemaining: number
  attemptsUsed: number
  refreshLicense: () => Promise<void>
  emailVerificationPending: string | null
  clearEmailVerificationPending: () => void
  isSupabaseMode: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasLicense, setHasLicense] = useState(false)
  const [attemptsRemaining, setAttemptsRemaining] = useState(0)
  const [attemptsUsed, setAttemptsUsed] = useState(0)
  const [emailVerificationPending, setEmailVerificationPending] = useState<
    string | null
  >(null)
  const [supabaseMode, setSupabaseMode] = useState(false)

  const checkLicenseStatus = async (userId: string) => {
    try {
      const licenseInfo = await getLicenseInfo(userId)

      if (licenseInfo) {
        setHasLicense(licenseInfo.hasLicense)
        setAttemptsRemaining(licenseInfo.attemptsRemaining)
        setAttemptsUsed(licenseInfo.attemptsUsed)

        console.log('[AuthContext] License status:', {
          hasLicense: licenseInfo.hasLicense,
          attemptsRemaining: licenseInfo.attemptsRemaining,
          attemptsUsed: licenseInfo.attemptsUsed,
        })
      } else {
        setHasLicense(false)
        setAttemptsRemaining(0)
        setAttemptsUsed(0)
      }
    } catch (error) {
      console.error('[AuthContext] Error checking license:', error)
      setHasLicense(false)
      setAttemptsRemaining(0)
      setAttemptsUsed(0)
    }
  }

  const refreshLicense = async () => {
    if (user) {
      await checkLicenseStatus(user.id)
    }
  }

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (!isSupabaseConfigured()) {
          console.log(
            '[AuthContext] Supabase not configured, using local storage'
          )
          const storedUser = localStorage.getItem('pmp_user')
          if (storedUser) {
            const userData = JSON.parse(storedUser)
            setUser(userData)
            await checkLicenseStatus(userData.id)
          }
          setIsLoading(false)
          setSupabaseMode(false)
          return
        }

        const { data } = await supabase.auth.getSession()
        if (data?.session?.user) {
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('user_id', data.session.user.id)
            .single()

          if (profile) {
            const userData: User = {
              id: profile.user_id,
              email: data.session.user.email || '',
              name: profile.name,
            }
            setUser(userData)
            await checkLicenseStatus(profile.user_id)
          }
        }
      } catch (error) {
        console.error('[AuthContext] Auth initialization error:', error)
      } finally {
        setIsLoading(false)
        setSupabaseMode(isSupabaseConfigured())
      }
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      if (!isSupabaseConfigured()) {
        const usersData = localStorage.getItem('pmp_users')
        const users = usersData ? JSON.parse(usersData) : {}

        if (!users[email]) {
          throw new Error('User not found. Please sign up first.')
        }

        const storedUser = users[email]
        if (storedUser.password !== password) {
          throw new Error('Invalid password')
        }

        const userData: User = {
          id: storedUser.id,
          email: storedUser.email,
          name: storedUser.name,
        }

        setUser(userData)
        localStorage.setItem('pmp_user', JSON.stringify(userData))
        await checkLicenseStatus(storedUser.id)
        return
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      if (data.user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', data.user.id)
          .single()

        if (profile) {
          const userData: User = {
            id: profile.user_id,
            email: data.user.email || '',
            name: profile.name,
          }
          setUser(userData)
          await checkLicenseStatus(profile.user_id)
        }
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error('Login failed. Please try again.')
    }
  }

  const signup = async (email: string, password: string, name: string) => {
    try {
      if (!isSupabaseConfigured()) {
        const usersData = localStorage.getItem('pmp_users')
        const users = usersData ? JSON.parse(usersData) : {}

        if (users[email]) {
          throw new Error('User already exists with this email')
        }

        const newUser = {
          id: `user_${Date.now()}`,
          email,
          name,
          password,
          createdAt: new Date().toISOString(),
        }

        users[email] = newUser
        localStorage.setItem('pmp_users', JSON.stringify(users))

        const userData: User = {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
        }

        setUser(userData)
        localStorage.setItem('pmp_user', JSON.stringify(userData))
        return
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) throw error

      localStorage.setItem('pmp_email_verification_pending', email)
      setEmailVerificationPending(email)

      if (data.user) {
        const { error: profileError } = await supabase
          .from('user_profiles')
          .insert([
            {
              user_id: data.user.id,
              email: data.user.email,
              name,
              created_at: new Date().toISOString(),
            },
          ])

        if (profileError) throw profileError
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error('Signup failed. Please try again.')
    }
  }

  const clearEmailVerificationPending = () => {
    setEmailVerificationPending(null)
    localStorage.removeItem('pmp_email_verification_pending')
  }

  const logout = async () => {
    try {
      if (isSupabaseConfigured()) {
        await supabase.auth.signOut()
      }
      setUser(null)
      setHasLicense(false)
      setAttemptsRemaining(0)
      setAttemptsUsed(0)
      setEmailVerificationPending(null)
      localStorage.removeItem('pmp_user')
      localStorage.removeItem('pmp_email_verification_pending')
    } catch (error) {
      console.error('[AuthContext] Logout error:', error)
    }
  }

  useEffect(() => {
    const storedEmail = localStorage.getItem('pmp_email_verification_pending')
    if (storedEmail && !user) {
      setEmailVerificationPending(storedEmail)
    }
  }, [user])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
        hasLicense,
        attemptsRemaining,
        attemptsUsed,
        refreshLicense,
        emailVerificationPending,
        clearEmailVerificationPending,
        isSupabaseMode: supabaseMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
