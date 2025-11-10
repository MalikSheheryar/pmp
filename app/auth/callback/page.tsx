'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { supabase, isSupabaseConfigured } from '@/lib/supabase-client'

export default function AuthCallbackPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  )
  const [message, setMessage] = useState('Verifying your email...')

  useEffect(() => {
    const handleCallback = async () => {
      try {
        if (!isSupabaseConfigured()) {
          setStatus('error')
          setMessage('Email verification not available in this mode')
          setTimeout(() => router.push('/login'), 3000)
          return
        }

        // Check for error in URL params
        const error = searchParams.get('error')
        const errorCode = searchParams.get('error_code')
        const errorDescription = searchParams.get('error_description')

        if (error || errorCode) {
          throw new Error(
            errorDescription ||
              `${errorCode || error}: Email link is invalid or has expired`
          )
        }

        // Get the session from Supabase
        const { data, error: sessionError } = await supabase.auth.getSession()

        if (sessionError) {
          throw sessionError
        }

        if (data?.session) {
          // Clear the email verification pending flag
          localStorage.removeItem('pmp_email_verification_pending')

          setStatus('success')
          setMessage('Email verified successfully! Redirecting to home...')

          // Redirect to home page instead of login since user is now logged in
          setTimeout(() => router.push('/'), 2000)
        } else {
          throw new Error('Session not found after email confirmation')
        }
      } catch (error) {
        console.error('[v0] Callback error:', error)
        setStatus('error')
        setMessage(
          error instanceof Error
            ? error.message
            : 'Email verification failed. Please try signing up again.'
        )

        // Clear the pending email flag on error
        localStorage.removeItem('pmp_email_verification_pending')

        setTimeout(() => router.push('/signup'), 3000)
      }
    }

    handleCallback()
  }, [router, searchParams])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {status === 'loading' && (
            <>
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                Verifying Email
              </h1>
              <p className="text-slate-600">{message}</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                Email Verified!
              </h1>
              <p className="text-slate-600 mb-4">{message}</p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800">
                  Your account is now active and you're logged in.
                </p>
              </div>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                Verification Failed
              </h1>
              <p className="text-slate-600 mb-6">{message}</p>
              <button
                onClick={() => router.push('/signup')}
                className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-lg hover:from-red-700 hover:to-red-800 transition-all"
              >
                Back to Sign Up
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
