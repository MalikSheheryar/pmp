import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase-server'

export async function POST(request: Request) {
  try {
    const { sessionId } = await request.json()

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      )
    }

    // Retrieve the checkout session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.payment_status !== 'paid') {
      return NextResponse.json(
        { error: 'Payment not completed' },
        { status: 400 }
      )
    }

    // Get userId from metadata
    const userId = session.metadata?.userId

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID not found in session' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Check if payment already processed by stripe_session_id
    const { data: existingPayment } = await supabase
      .from('payments')
      .select('id')
      .eq('stripe_session_id', sessionId)
      .maybeSingle()

    if (existingPayment) {
      // Payment already processed - still return success
      console.log('[Payment] Already processed:', sessionId)
      return NextResponse.json({
        success: true,
        userId,
        message: 'Payment already processed',
        alreadyProcessed: true,
      })
    }

    // 1. Create payment record
    const { data: paymentData, error: paymentError } = await supabase
      .from('payments')
      .insert({
        user_id: userId,
        stripe_session_id: sessionId,
        amount: (session.amount_total || 0) / 100, // Convert cents to dollars
        status: 'completed',
      })
      .select()
      .single()

    if (paymentError) {
      console.error('[Payment Record] Error:', paymentError)

      // Check if it's a duplicate key error (race condition)
      if (paymentError.code === '23505') {
        return NextResponse.json({
          success: true,
          userId,
          message: 'Payment already processed',
          alreadyProcessed: true,
        })
      }

      throw new Error('Failed to create payment record')
    }

    console.log('[Payment] Created:', paymentData.id)

    // 2. Calculate expiry date (30 days from now)
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 30)

    // 3. Check for existing license (now only one per user due to unique constraint)
    const { data: existingLicense, error: fetchLicenseError } = await supabase
      .from('licenses')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (fetchLicenseError) {
      console.error('[License Fetch] Error:', fetchLicenseError)
      throw new Error('Failed to fetch existing license')
    }

    if (existingLicense) {
      // Renew existing license - reset to 2 attempts and extend expiry
      const { data: updatedLicense, error: licenseError } = await supabase
        .from('licenses')
        .update({
          attempts_remaining: 2, // Reset to 2 attempts (not adding)
          expires_at: expiresAt.toISOString(),
        })
        .eq('user_id', userId)
        .select()
        .single()

      if (licenseError) {
        console.error('[License Update] Error:', licenseError)
        throw new Error('Failed to update license')
      }

      console.log('[License] Renewed:', updatedLicense.id, {
        attempts: updatedLicense.attempts_remaining,
        expires: updatedLicense.expires_at,
      })
    } else {
      // Create new license (first purchase)
      const { data: newLicense, error: licenseError } = await supabase
        .from('licenses')
        .insert({
          user_id: userId,
          attempts_remaining: 2,
          expires_at: expiresAt.toISOString(),
        })
        .select()
        .single()

      if (licenseError) {
        console.error('[License Create] Error:', licenseError)
        throw new Error('Failed to create license')
      }

      console.log('[License] Created:', newLicense.id, {
        attempts: newLicense.attempts_remaining,
        expires: newLicense.expires_at,
      })
    }

    return NextResponse.json({
      success: true,
      userId,
      message: 'Payment verified and license activated successfully',
      alreadyProcessed: false,
    })
  } catch (error) {
    console.error('[Verify Payment] Error:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Failed to verify payment',
      },
      { status: 500 }
    )
  }
}
