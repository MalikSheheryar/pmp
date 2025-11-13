'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Loader2, CheckCircle, XCircle } from 'lucide-react'
import { useSearchParams, useRouter } from 'next/navigation'

export function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  )
  const [message, setMessage] = useState('')

  useEffect(() => {
    const sessionId = searchParams.get('session_id')
    if (!sessionId) {
      setStatus('error')
      setMessage('No payment session found')
      return
    }
    verifyPayment(sessionId)
  }, [searchParams])

  const verifyPayment = async (sessionId: string) => {
    try {
      const response = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })
      const data = await response.json()
      if (response.ok) {
        setStatus('success')
        setMessage('Your license has been activated successfully!')
        setTimeout(() => router.push('/simulation'), 3000)
      } else {
        setStatus('error')
        setMessage(data.error || 'Payment verification failed')
      }
    } catch (error) {
      console.error('[Payment Verification] Error:', error)
      setStatus('error')
      setMessage('Failed to verify payment')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
      >
        {status === 'loading' && (
          <>
            <Loader2 className="w-16 h-16 animate-spin text-secondary mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-primary mb-2">
              Verifying Payment
            </h1>
            <p className="text-slate-600">
              Please wait while we verify your payment...
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              Payment Successful!
            </h1>
            <p className="text-slate-600 mb-4">{message}</p>
            <p className="text-sm text-slate-500">
              Redirecting to simulation page...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-10 h-10 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              Payment Failed
            </h1>
            <p className="text-slate-600 mb-6">{message}</p>
            <button
              onClick={() => router.push('/simulation')}
              className="btn-primary"
            >
              Return to Simulation
            </button>
          </>
        )}
      </motion.div>
    </div>
  )
}
