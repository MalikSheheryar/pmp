'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Loader2, AlertCircle } from 'lucide-react'
import { useAuth } from '@/context/auth-context'
import { STRIPE_CONFIG } from '@/lib/stripe-config'

interface StripePaymentModalProps {
  onSuccess: () => void
  onClose: () => void
}

export function StripePaymentModal({
  onSuccess,
  onClose,
}: StripePaymentModalProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCheckout = async () => {
    if (!user) {
      setError('User not logged in')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session')
      }

      // Redirect to Stripe Checkout using the URL
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('No checkout URL received')
      }
    } catch (err) {
      console.error('[Payment] Error:', err)
      setError(err instanceof Error ? err.message : 'Failed to start checkout')
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onClose()
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary">
              Unlock PMP Simulation
            </h2>
            <button
              onClick={onClose}
              disabled={loading}
              className="text-slate-500 hover:text-slate-700 disabled:opacity-50"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-3">
              What's Included:
            </h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>✓ 2 full-length PMP exam simulations (180 questions each)</li>
              <li>✓ 230-minute timer per attempt</li>
              <li>✓ Resume from where you left off</li>
              <li>✓ Detailed answer explanations</li>
              <li>✓ PMBOK references for every question</li>
              <li>✓ Valid for 30 days</li>
            </ul>
          </div>

          <div className="bg-slate-100 rounded-lg p-4 mb-6">
            <div className="text-3xl font-bold text-primary mb-2">
              ${(STRIPE_CONFIG.priceInCents / 100).toFixed(2)}
            </div>
            <p className="text-sm text-slate-600">
              Valid for 2 exam attempts (30 days)
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 flex gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            {loading ? 'Loading...' : 'Proceed to Secure Checkout'}
          </button>

          <p className="text-xs text-center text-slate-500 mt-4">
            Secured by Stripe. You'll be redirected to complete your payment.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
