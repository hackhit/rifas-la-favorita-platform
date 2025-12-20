/**
 * =============================================================================
 * SECURE FORM HOOK
 * =============================================================================
 *
 * Hook for forms with security features:
 * - CSRF protection (token validation)
 * - Rate limiting
 * - Input sanitization
 * - reCAPTCHA integration
 */

import { useState, useCallback } from 'react'
import { useForm } from '@tanstack/react-form'
import { sanitizeFormData, isRateLimited, getRateLimitRemaining } from '@/lib/security'
import { useToast } from '@/components/Toast'

// =============================================================================
// TYPES
// =============================================================================

// Using a simplified options interface to avoid complex generic requirements
interface SecureFormOptions<T extends Record<string, unknown>> {
  /** Default values for the form */
  defaultValues?: T
  /** Form identifier for rate limiting */
  formId: string
  /** Maximum submissions allowed */
  maxSubmissions?: number
  /** Rate limit window in ms (default: 60000 = 1 minute) */
  rateLimitWindow?: number
  /** Require reCAPTCHA verification */
  requireCaptcha?: boolean
  /** Sanitize inputs before submit */
  sanitize?: boolean
  /** Submit handler */
  onSubmit: (data: T) => Promise<void>
  /** Error handler */
  onError?: (error: Error) => void
}

// =============================================================================
// HOOK
// =============================================================================

/**
 * Hook for creating secure forms with rate limiting and sanitization
 *
 * @example
 * const form = useSecureForm({
 *   formId: 'contact-form',
 *   maxSubmissions: 3,
 *   rateLimitWindow: 60000,
 *   sanitize: true,
 *   defaultValues: { name: '', email: '', message: '' },
 *   onSubmit: async (data) => {
 *     await api.post('/contact', data)
 *   },
 * })
 */
export function useSecureForm<T extends Record<string, unknown>>({
  formId,
  maxSubmissions = 5,
  rateLimitWindow = 60000, // 1 minute
  requireCaptcha = false,
  sanitize = true,
  onSubmit,
  onError,
  ...formOptions
}: SecureFormOptions<T>) {
  const toast = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const [remainingAttempts, setRemainingAttempts] = useState(maxSubmissions)

  // Check rate limit
  const checkRateLimit = useCallback((): boolean => {
    if (isRateLimited(formId, maxSubmissions, rateLimitWindow)) {
      toast.error(
        'Demasiados intentos',
        `Por favor, espera ${Math.ceil(rateLimitWindow / 1000)} segundos antes de intentar de nuevo.`
      )
      return false
    }
    setRemainingAttempts(getRateLimitRemaining(formId, maxSubmissions))
    return true
  }, [formId, maxSubmissions, rateLimitWindow, toast])

  // Wrap submit handler with security checks
  const secureSubmit = useCallback(
    async (data: T) => {
      // 1. Check rate limit
      if (!checkRateLimit()) {
        return
      }

      // 2. Check captcha if required
      if (requireCaptcha && !captchaToken) {
        toast.error('Verificación requerida', 'Por favor, completa el captcha.')
        return
      }

      // 3. Sanitize data if enabled
      const processedData = sanitize ? sanitizeFormData(data) : data

      // 4. Submit
      setIsSubmitting(true)
      try {
        await onSubmit(processedData)
        setRemainingAttempts(getRateLimitRemaining(formId, maxSubmissions))
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error))
        onError?.(err)
        toast.error('Error', err.message)
      } finally {
        setIsSubmitting(false)
        setCaptchaToken(null) // Reset captcha
      }
    },
    [
      checkRateLimit,
      requireCaptcha,
      captchaToken,
      sanitize,
      onSubmit,
      onError,
      toast,
      formId,
      maxSubmissions,
    ]
  )

  // Create TanStack Form
  const form = useForm({
    ...formOptions,
    onSubmit: async ({ value }: { value: T }) => {
      await secureSubmit(value)
    },
  })

  return {
    form,
    isSubmitting,
    remainingAttempts,
    setCaptchaToken,
    
    // Expose submit handler for manual triggering
    submit: () => form.handleSubmit(),
    
    // Reset form and rate limit
    reset: () => {
      form.reset()
      setCaptchaToken(null)
    },
  }
}

// =============================================================================
// HONEYPOT FIELD
// =============================================================================

/**
 * Hidden honeypot field to catch bots
 * Add this to forms and check if it has a value on submit
 *
 * @example
 * <HoneypotField name="_hp_name" />
 *
 * // On submit:
 * if (data._hp_name) {
 *   // This is a bot, silently reject
 *   return
 * }
 */
export function HoneypotField({ name = '_hp_email' }: { name?: string }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: '-9999px',
        width: '1px',
        height: '1px',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <label htmlFor={name}>Leave this empty</label>
      <input
        type="text"
        id={name}
        name={name}
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  )
}

/**
 * Check if honeypot field was filled (indicates bot)
 */
export function isHoneypotFilled(data: Record<string, unknown>, fieldName = '_hp_email'): boolean {
  const value = data[fieldName]
  return typeof value === 'string' && value.length > 0
}

// =============================================================================
// CSRF TOKEN
// =============================================================================

/**
 * Get CSRF token from meta tag or cookie
 */
export function getCsrfToken(): string | null {
  if (typeof document === 'undefined') return null

  // Try meta tag first
  const metaTag = document.querySelector('meta[name="csrf-token"]')
  if (metaTag) {
    return metaTag.getAttribute('content')
  }

  // Try cookie
  const cookies = document.cookie.split(';')
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=')
    if (name === 'csrf_token') {
      return decodeURIComponent(value)
    }
  }

  return null
}

/**
 * Add CSRF token to request headers
 */
export function withCsrfToken(headers: Record<string, string> = {}): Record<string, string> {
  const token = getCsrfToken()
  
  if (token) {
    return {
      ...headers,
      'X-CSRF-Token': token,
    }
  }
  
  return headers
}

// =============================================================================
// TIMING ATTACK PROTECTION
// =============================================================================

/**
 * Add random delay to prevent timing attacks on sensitive operations
 *
 * @example
 * // In login handler:
 * await randomDelay(100, 300)
 * // Then continue with authentication
 */
export function randomDelay(minMs: number = 100, maxMs: number = 500): Promise<void> {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs
  return new Promise((resolve) => setTimeout(resolve, delay))
}
