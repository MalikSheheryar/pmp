'use client'

import type React from 'react'
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '@/lib/supabase-client'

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
  emailVerificationPending: string | null
  clearEmailVerificationPending: () => void
  isSupabaseMode: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasLicense, setHasLicense] = useState(false)
  const [emailVerificationPending, setEmailVerificationPending] = useState<
    string | null
  >(null)
  const [supabaseMode, setSupabaseMode] = useState(false)

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (!isSupabaseConfigured()) {
          console.log(
            '[v0] Supabase not configured, using local storage fallback'
          )
          const storedUser = localStorage.getItem('pmp_user')
          if (storedUser) {
            const userData = JSON.parse(storedUser)
            setUser(userData)
            checkLicenseStatus(userData.id)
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
            checkLicenseStatus(profile.user_id)
          }
        }
      } catch (error) {
        console.error('[v0] Auth initialization error:', error)
      } finally {
        setIsLoading(false)
        setSupabaseMode(isSupabaseConfigured())
      }
    }

    initAuth()
  }, [])

  const checkLicenseStatus = async (userId: string) => {
    try {
      if (!isSupabaseConfigured()) {
        const licenseData = localStorage.getItem(`pmp_license_${userId}`)
        if (licenseData) {
          const license = JSON.parse(licenseData)
          setHasLicense(
            license.isActive && new Date(license.expiresAt) > new Date()
          )
        }
        return
      }

      const { data } = await supabase
        .from('licenses')
        .select('*')
        .eq('user_id', userId)
        .gt('expires_at', new Date().toISOString())
        .single()

      setHasLicense(!!data)
    } catch (error) {
      console.log('[v0] No active license found')
      setHasLicense(false)
    }
  }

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
        checkLicenseStatus(storedUser.id)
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
          checkLicenseStatus(profile.user_id)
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

      // Store the pending email in localStorage to persist across page refreshes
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
      setEmailVerificationPending(null)
      localStorage.removeItem('pmp_user')
      localStorage.removeItem('pmp_email_verification_pending')
    } catch (error) {
      console.error('[v0] Logout error:', error)
    }
  }

  // Check for stored email verification pending on mount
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
