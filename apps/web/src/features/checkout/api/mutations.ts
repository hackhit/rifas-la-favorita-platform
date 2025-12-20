/**
 * =============================================================================
 * CHECKOUT FEATURE - MUTATIONS
 * =============================================================================
 *
 * TanStack Query mutations for checkout operations
 * Includes idempotency keys to prevent duplicate orders
 */

import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as Sentry from '@sentry/tanstackstart-react'
import { queryKeys } from '@/integrations/tanstack-query/root-provider'
import { api } from '@/lib/api'
import type { CreateCheckoutRequest, CheckoutResponse } from '../types'

// =============================================================================
// IDEMPOTENCY KEY MANAGEMENT
// =============================================================================

/**
 * Generate a unique idempotency key for a checkout
 * Uses raffle ID + timestamp + random string
 */
function generateIdempotencyKey(raffleId: string): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 10)
  return `checkout_${raffleId}_${timestamp}_${random}`
}

/**
 * Store idempotency key in session storage
 * This prevents duplicate submissions on page refresh
 */
function storeIdempotencyKey(raffleId: string, key: string): void {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem(`checkout_key_${raffleId}`, key)
  }
}

/**
 * Get stored idempotency key for a raffle
 */
function getStoredIdempotencyKey(raffleId: string): string | null {
  if (typeof sessionStorage !== 'undefined') {
    return sessionStorage.getItem(`checkout_key_${raffleId}`)
  }
  return null
}

/**
 * Clear idempotency key after successful checkout
 */
function clearIdempotencyKey(raffleId: string): void {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.removeItem(`checkout_key_${raffleId}`)
  }
}

// =============================================================================
// CHECKOUT MUTATION
// =============================================================================

interface UseCreateCheckoutOptions {
  /** Called on successful checkout creation */
  onSuccess?: (response: CheckoutResponse) => void
  /** Called on error */
  onError?: (error: Error) => void
  /** Auto-redirect to checkout URL */
  autoRedirect?: boolean
}

/**
 * Create a checkout session
 * 
 * Features:
 * - Idempotency key to prevent duplicate orders
 * - Sentry tracking for analytics
 * - GA4 events for conversion tracking
 * - Automatic redirect to payment page
 * 
 * @example
 * const checkout = useCreateCheckout({
 *   onSuccess: (response) => console.log('Checkout created:', response),
 *   autoRedirect: true,
 * })
 * 
 * checkout.mutate({ raffleId: '123', tickets: 5 })
 */
export function useCreateCheckout(options: UseCreateCheckoutOptions = {}) {
  const { onSuccess, onError, autoRedirect = true } = options
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateCheckoutRequest): Promise<CheckoutResponse> => {
      // Get or create idempotency key
      let idempotencyKey = getStoredIdempotencyKey(data.raffleId)
      
      if (!idempotencyKey) {
        idempotencyKey = generateIdempotencyKey(data.raffleId)
        storeIdempotencyKey(data.raffleId, idempotencyKey)
      }

      // Add Sentry breadcrumb for tracking
      Sentry.addBreadcrumb({
        category: 'checkout',
        message: 'Creating checkout session',
        level: 'info',
        data: {
          raffleId: data.raffleId,
          tickets: data.tickets,
          idempotencyKey,
        },
      })

      // Make the API request with idempotency key
      const response = await api.post<CheckoutResponse>(
        '/billing/checkout',
        {
          orderId: data.raffleId,
          tickets: data.tickets,
          email: data.email,
          phone: data.phone,
          name: data.name,
        },
        {
          headers: {
            'X-Idempotency-Key': idempotencyKey,
          },
        }
      )

      return response
    },

    onSuccess: (response, variables) => {
      // Clear idempotency key on success
      clearIdempotencyKey(variables.raffleId)

      // Track conversion event
      if (typeof window !== 'undefined' && (window as { gtag?: Function }).gtag) {
        (window as { gtag: Function }).gtag('event', 'begin_checkout', {
          value: response.amount,
          currency: response.currency || 'USD',
          items: [{
            item_id: variables.raffleId,
            item_name: 'Raffle Ticket',
            quantity: variables.tickets,
            price: response.amount / variables.tickets,
          }],
        })
      }

      // Log to Sentry for analytics
      Sentry.addBreadcrumb({
        category: 'checkout',
        message: 'Checkout session created successfully',
        level: 'info',
        data: {
          orderId: response.orderId,
          sessionId: response.sessionId,
          amount: response.amount,
        },
      })

      // Call custom onSuccess handler
      onSuccess?.(response)

      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: queryKeys.tickets.availability(variables.raffleId) })

      // Auto-redirect to checkout
      if (autoRedirect && response.checkoutUrl) {
        window.location.href = response.checkoutUrl
      }
    },

    onError: (error, variables) => {
      // Log error to Sentry
      Sentry.captureException(error, {
        tags: { feature: 'checkout', raffleId: variables.raffleId },
        extra: { tickets: variables.tickets },
      })

      // Don't clear idempotency key on error - allows retry with same key
      
      // Call custom error handler
      onError?.(error instanceof Error ? error : new Error(String(error)))
    },

    // Retry once on error (with same idempotency key)
    retry: 1,
    retryDelay: 1000,
  })
}

// =============================================================================
// PAYMENT STATUS POLLING
// =============================================================================

import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import type { PaymentRecord } from '../types'

interface UsePaymentStatusOptions {
  /** Enable polling */
  enabled?: boolean
  /** Polling interval in ms (default: 3000) */
  pollInterval?: number
  /** Called when payment is confirmed */
  onConfirmed?: (payment: PaymentRecord) => void
}

/**
 * Poll payment status from Supabase
 * 
 * @example
 * const { data: payment, isPolling } = usePaymentStatus('order-123', {
 *   onConfirmed: () => router.navigate({ to: '/checkout/success' }),
 * })
 */
export function usePaymentStatus(orderId: string | null, options: UsePaymentStatusOptions = {}) {
  const { enabled = true, pollInterval = 3000, onConfirmed } = options

  return useQuery({
    queryKey: queryKeys.payments.status(orderId || ''),
    queryFn: async (): Promise<PaymentRecord | null> => {
      if (!orderId) return null

      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .eq('order_id', orderId)
        .single()

      if (error) {
        console.warn('[Payment Status] Error fetching:', error.message)
        return null
      }

      // Call onConfirmed when payment is successful
      if (data && (data.status === 'paid' || data.status === 'confirmed')) {
        onConfirmed?.(data as PaymentRecord)
      }

      return data as PaymentRecord
    },
    enabled: enabled && !!orderId,
    refetchInterval: (query) => {
      // Stop polling if payment is confirmed or failed
      const status = query.state.data?.status
      if (status === 'paid' || status === 'confirmed' || status === 'failed') {
        return false
      }
      return pollInterval
    },
    staleTime: 0, // Always fetch fresh data
  })
}
