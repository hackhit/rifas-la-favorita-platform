/**
 * =============================================================================
 * INPUT SANITIZATION UTILITIES
 * =============================================================================
 *
 * Security utilities for sanitizing and validating user inputs
 */

// =============================================================================
// HTML SANITIZATION
// =============================================================================

/**
 * Escape HTML entities to prevent XSS
 *
 * @example
 * escapeHtml('<script>alert("xss")</script>')
 * // Returns: '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
 */
export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

/**
 * Strip all HTML tags from string
 *
 * @example
 * stripHtml('<p>Hello <b>World</b></p>')
 * // Returns: 'Hello World'
 */
export function stripHtml(html: string): string {
  if (typeof document !== 'undefined') {
    const doc = new DOMParser().parseFromString(html, 'text/html')
    return doc.body.textContent || ''
  }
  // Fallback for SSR
  return html.replace(/<[^>]*>/g, '')
}

// =============================================================================
// STRING SANITIZATION
// =============================================================================

/**
 * Trim and normalize whitespace
 */
export function normalizeWhitespace(str: string): string {
  return str.trim().replace(/\s+/g, ' ')
}

/**
 * Remove non-printable characters
 */
export function removeControlChars(str: string): string {
  // eslint-disable-next-line no-control-regex
  return str.replace(/[\x00-\x1F\x7F]/g, '')
}

/**
 * Sanitize string for safe display
 * Combines escaping and normalization
 */
export function sanitizeString(str: string): string {
  return escapeHtml(normalizeWhitespace(removeControlChars(str)))
}

// =============================================================================
// INPUT VALIDATION
// =============================================================================

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number (Venezuelan format)
 */
export function isValidPhoneVE(phone: string): boolean {
  // Accepts: 04XX-XXXXXXX, 04XXXXXXXXX, +58 4XX-XXXXXXX
  const phoneRegex = /^(\+58\s?)?0?4(12|14|16|24|26)\d{7}$/
  const cleaned = phone.replace(/[-\s]/g, '')
  return phoneRegex.test(cleaned)
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Mínimo 8 caracteres')
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Al menos una letra minúscula')
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Al menos una letra mayúscula')
  }
  if (!/\d/.test(password)) {
    errors.push('Al menos un número')
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Validate username
 */
export function isValidUsername(username: string): boolean {
  // 3-20 characters, alphanumeric and underscores only
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/
  return usernameRegex.test(username)
}

// =============================================================================
// INPUT FORMATTING
// =============================================================================

/**
 * Format phone number for display
 */
export function formatPhoneVE(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  
  if (cleaned.length === 11 && cleaned.startsWith('0')) {
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`
  }
  
  if (cleaned.length === 10) {
    return `0${cleaned.slice(0, 3)}-${cleaned.slice(3)}`
  }
  
  return phone
}

/**
 * Format currency amount
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('es-VE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format date for display
 */
export function formatDate(date: Date | string, locale: string = 'es-VE'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// =============================================================================
// URL VALIDATION
// =============================================================================

/**
 * Validate URL format
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Validate URL is safe (not javascript:, data:, etc.)
 */
export function isSafeUrl(url: string): boolean {
  const unsafeProtocols = ['javascript:', 'data:', 'vbscript:', 'file:']
  const lowerUrl = url.toLowerCase().trim()
  
  return !unsafeProtocols.some((protocol) => lowerUrl.startsWith(protocol))
}

/**
 * Sanitize URL - only allow http(s) and relative URLs
 */
export function sanitizeUrl(url: string): string {
  const trimmed = url.trim()
  
  // Allow relative URLs
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return trimmed
  }
  
  // Allow http(s) URLs
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  
  // Add https to URLs without protocol
  if (/^[\w.-]+\.[a-z]{2,}/.test(trimmed)) {
    return `https://${trimmed}`
  }
  
  // Block everything else
  return '#'
}

// =============================================================================
// FORM DATA SANITIZATION
// =============================================================================

/**
 * Sanitize an object of form values
 */
export function sanitizeFormData<T extends Record<string, unknown>>(data: T): T {
  const sanitized: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value)
    } else if (Array.isArray(value)) {
      sanitized[key] = value.map((item) =>
        typeof item === 'string' ? sanitizeString(item) : item
      )
    } else if (value !== null && typeof value === 'object') {
      sanitized[key] = sanitizeFormData(value as Record<string, unknown>)
    } else {
      sanitized[key] = value
    }
  }

  return sanitized as T
}

// =============================================================================
// SQL INJECTION PREVENTION
// =============================================================================

/**
 * Escape SQL special characters (for query building)
 * NOTE: Always use parameterized queries instead when possible
 */
export function escapeSqlLike(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/%/g, '\\%')
    .replace(/_/g, '\\_')
}

// =============================================================================
// RATE LIMITING
// =============================================================================

interface RateLimitState {
  count: number
  resetAt: number
}

const rateLimits = new Map<string, RateLimitState>()

/**
 * Check if action is rate limited
 *
 * @param key - Unique identifier for the action
 * @param maxAttempts - Maximum attempts allowed
 * @param windowMs - Time window in milliseconds
 * @returns true if action should be blocked
 *
 * @example
 * if (isRateLimited('login_' + email, 5, 60000)) {
 *   throw new Error('Demasiados intentos. Espera 1 minuto.')
 * }
 */
export function isRateLimited(
  key: string,
  maxAttempts: number,
  windowMs: number
): boolean {
  const now = Date.now()
  const state = rateLimits.get(key)

  // Clean up expired entries
  if (state && now >= state.resetAt) {
    rateLimits.delete(key)
  }

  const current = rateLimits.get(key)

  if (!current) {
    rateLimits.set(key, { count: 1, resetAt: now + windowMs })
    return false
  }

  if (current.count >= maxAttempts) {
    return true
  }

  current.count++
  return false
}

/**
 * Get remaining attempts for rate limit
 */
export function getRateLimitRemaining(
  key: string,
  maxAttempts: number
): number {
  const state = rateLimits.get(key)
  
  if (!state || Date.now() >= state.resetAt) {
    return maxAttempts
  }
  
  return Math.max(0, maxAttempts - state.count)
}

/**
 * Reset rate limit for a key
 */
export function resetRateLimit(key: string): void {
  rateLimits.delete(key)
}
