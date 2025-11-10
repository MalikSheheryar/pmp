'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Loader2, AlertCircle } from 'lucide-react'
import { recordPayment } from '@/lib/session-manager'
import { useAuth } from '@/context/auth-context'

interface StripePaymentModalProps {
  onSuccess: () => void
  onClose: () => void
}

const STRIPE_PUBLISHABLE_KEY =
  'pk_test_51OMvY2JQs0g5qfIaFd7k0E8Z9X3R5T7N9P2Q4S6U8V0W2Y4Z6A8B0C2D4E6F8H0J'

export default function StripePaymentModal({
  onSuccess,
  onClose,
}: StripePaymentModalProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [step, setStep] = useState<'info' | 'payment' | 'success'>('info')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')

  const handleSimulatePayment = async () => {
    if (!user) {
      setError('User not logged in')
      return
    }

    setLoading(true)
    setError(null)

    try {
      console.log('[PaymentModal] Processing payment for user:', user.email)
      console.log('[PaymentModal] User ID:', user.id)

      // Simulate payment processing delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Record payment and create license in Supabase
      await recordPayment(user.id)

      console.log('[PaymentModal] Payment and license created successfully')

      setStep('success')

      // Wait a moment before calling onSuccess
      setTimeout(() => {
        console.log('[PaymentModal] Calling onSuccess callback')
        onSuccess()
      }, 1500)
    } catch (err) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : 'Payment processing failed. Please try again.'
      setError(errorMsg)
      console.error('[PaymentModal] Payment error:', err)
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
        if (e.target === e.currentTarget && !loading) {
          onClose()
        }
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {step === 'info' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-primary">
                Unlock PMP Simulation
              </h2>
              <button
                onClick={onClose}
                className="text-slate-500 hover:text-slate-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-3">
                What's Included:
              </h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>
                  ✓ 2 full-length PMP exam simulations (180 questions each)
                </li>
                <li>✓ 230-minute timer per attempt</li>
                <li>✓ Resume from where you left off</li>
                <li>✓ Detailed answer explanations</li>
                <li>✓ PMBOK references for every question</li>
                <li>✓ Valid for 30 days</li>
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6">
              <p className="text-xs text-amber-700">
                <strong>Test Mode:</strong> Using test Stripe keys. Card:{' '}
                <code>4242 4242 4242 4242</code>, Any future date, Any CVC
              </p>
            </div>

            <div className="bg-slate-100 rounded-lg p-4 mb-6">
              <div className="text-3xl font-bold text-primary mb-2">$10.00</div>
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
              onClick={() => setStep('payment')}
              className="btn-primary w-full py-3"
            >
              Proceed to Payment
            </button>
          </div>
        )}

        {step === 'payment' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-primary">
                Payment Details
              </h2>
              <button
                onClick={onClose}
                disabled={loading}
                className="text-slate-500 hover:text-slate-700 disabled:opacity-50"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-secondary"
                  disabled={loading}
                  maxLength={19}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Expiry
                  </label>
                  <input
                    type="text"
                    placeholder="12/25"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-secondary"
                    disabled={loading}
                    maxLength={5}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    CVC
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-secondary"
                    disabled={loading}
                    maxLength={4}
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-100 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-semibold">$10.00</span>
              </div>
              <div className="border-t border-slate-300 pt-2 flex justify-between items-center">
                <span className="font-semibold text-slate-700">Total</span>
                <span className="text-xl font-bold text-primary">$10.00</span>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 flex gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <button
              onClick={handleSimulatePayment}
              disabled={loading || !cardNumber || !expiry || !cvc}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              {loading ? 'Processing...' : 'Complete Payment'}
            </button>

            <button
              onClick={() => setStep('info')}
              disabled={loading}
              className="w-full mt-2 px-4 py-2 text-slate-600 hover:text-slate-700 disabled:opacity-50"
            >
              Back
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h2 className="text-2xl font-bold text-primary mb-2">
              Payment Successful!
            </h2>
            <p className="text-slate-600 mb-6">
              Your license is now active. You can now access 2 PMP exam
              simulations within the next 30 days.
            </p>
            <p className="text-sm text-slate-500">
              Refreshing license status...
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
