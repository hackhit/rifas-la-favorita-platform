/**
 * =============================================================================
 * SECURITY UTILITIES TESTS
 * =============================================================================
 */

import { describe, it, expect, beforeEach } from 'vitest'
import {
  escapeHtml,
  stripHtml,
  normalizeWhitespace,
  sanitizeString,
  isValidEmail,
  isValidPhoneVE,
  validatePassword,
  isValidUsername,
  isValidUrl,
  isSafeUrl,
  sanitizeUrl,
  sanitizeFormData,
  isRateLimited,
  getRateLimitRemaining,
  resetRateLimit,
} from '@/lib/security'

// =============================================================================
// HTML SANITIZATION TESTS
// =============================================================================

describe('escapeHtml', () => {
  it('should escape HTML special characters', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    )
  })

  it('should escape ampersands', () => {
    expect(escapeHtml('Tom & Jerry')).toBe('Tom &amp; Jerry')
  })

  it('should escape single quotes', () => {
    expect(escapeHtml("it's")).toBe('it&#039;s')
  })

  it('should return empty string for empty input', () => {
    expect(escapeHtml('')).toBe('')
  })

  it('should not modify safe strings', () => {
    expect(escapeHtml('Hello World')).toBe('Hello World')
  })
})

describe('stripHtml', () => {
  it('should remove HTML tags', () => {
    expect(stripHtml('<p>Hello <b>World</b></p>')).toBe('Hello World')
  })

  it('should handle nested tags', () => {
    expect(stripHtml('<div><span>Nested</span></div>')).toBe('Nested')
  })

  it('should return text as-is if no HTML', () => {
    expect(stripHtml('Plain text')).toBe('Plain text')
  })
})

describe('normalizeWhitespace', () => {
  it('should trim leading and trailing whitespace', () => {
    expect(normalizeWhitespace('  hello  ')).toBe('hello')
  })

  it('should collapse multiple spaces', () => {
    expect(normalizeWhitespace('hello    world')).toBe('hello world')
  })

  it('should handle tabs and newlines', () => {
    expect(normalizeWhitespace('hello\t\n  world')).toBe('hello world')
  })
})

describe('sanitizeString', () => {
  it('should escape HTML and normalize whitespace', () => {
    expect(sanitizeString('  <script>xss</script>  ')).toBe(
      '&lt;script&gt;xss&lt;/script&gt;'
    )
  })
})

// =============================================================================
// VALIDATION TESTS
// =============================================================================

describe('isValidEmail', () => {
  it('should accept valid emails', () => {
    expect(isValidEmail('test@example.com')).toBe(true)
    expect(isValidEmail('user.name@domain.co')).toBe(true)
    expect(isValidEmail('user+tag@example.org')).toBe(true)
  })

  it('should reject invalid emails', () => {
    expect(isValidEmail('not-an-email')).toBe(false)
    expect(isValidEmail('missing@domain')).toBe(false)
    expect(isValidEmail('@no-local.com')).toBe(false)
    expect(isValidEmail('spaces in@email.com')).toBe(false)
  })
})

describe('isValidPhoneVE', () => {
  it('should accept valid Venezuelan phone numbers', () => {
    expect(isValidPhoneVE('04161234567')).toBe(true)
    expect(isValidPhoneVE('0416-1234567')).toBe(true)
    expect(isValidPhoneVE('04121234567')).toBe(true)
    expect(isValidPhoneVE('04241234567')).toBe(true)
  })

  it('should reject invalid phone numbers', () => {
    expect(isValidPhoneVE('12345')).toBe(false)
    expect(isValidPhoneVE('04001234567')).toBe(false)
    expect(isValidPhoneVE('phone')).toBe(false)
  })
})

describe('validatePassword', () => {
  it('should accept strong passwords', () => {
    const result = validatePassword('SecurePass1')
    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  it('should reject short passwords', () => {
    const result = validatePassword('Short1')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Mínimo 8 caracteres')
  })

  it('should require uppercase letters', () => {
    const result = validatePassword('lowercase123')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Al menos una letra mayúscula')
  })

  it('should require lowercase letters', () => {
    const result = validatePassword('UPPERCASE123')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Al menos una letra minúscula')
  })

  it('should require numbers', () => {
    const result = validatePassword('NoNumbers!')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Al menos un número')
  })
})

describe('isValidUsername', () => {
  it('should accept valid usernames', () => {
    expect(isValidUsername('user_123')).toBe(true)
    expect(isValidUsername('JohnDoe')).toBe(true)
    expect(isValidUsername('abc')).toBe(true)
  })

  it('should reject invalid usernames', () => {
    expect(isValidUsername('ab')).toBe(false) // Too short
    expect(isValidUsername('user name')).toBe(false) // Space
    expect(isValidUsername('user@name')).toBe(false) // Special char
    expect(isValidUsername('a'.repeat(21))).toBe(false) // Too long
  })
})

// =============================================================================
// URL VALIDATION TESTS
// =============================================================================

describe('isValidUrl', () => {
  it('should accept valid URLs', () => {
    expect(isValidUrl('https://example.com')).toBe(true)
    expect(isValidUrl('http://localhost:3000')).toBe(true)
    expect(isValidUrl('https://sub.domain.co.uk/path?query=1')).toBe(true)
  })

  it('should reject invalid URLs', () => {
    expect(isValidUrl('not-a-url')).toBe(false)
    expect(isValidUrl('example.com')).toBe(false) // No protocol
  })
})

describe('isSafeUrl', () => {
  it('should accept safe URLs', () => {
    expect(isSafeUrl('https://example.com')).toBe(true)
    expect(isSafeUrl('http://example.com')).toBe(true)
    expect(isSafeUrl('/relative/path')).toBe(true)
  })

  it('should reject unsafe URLs', () => {
    expect(isSafeUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false)
    expect(isSafeUrl('vbscript:msgbox(1)')).toBe(false)
  })
})

describe('sanitizeUrl', () => {
  it('should allow http(s) URLs', () => {
    expect(sanitizeUrl('https://example.com')).toBe('https://example.com')
    expect(sanitizeUrl('http://example.com')).toBe('http://example.com')
  })

  it('should allow relative URLs', () => {
    expect(sanitizeUrl('/path/to/page')).toBe('/path/to/page')
    expect(sanitizeUrl('#anchor')).toBe('#anchor')
  })

  it('should add https to bare domains', () => {
    expect(sanitizeUrl('example.com')).toBe('https://example.com')
  })

  it('should block unsafe URLs', () => {
    expect(sanitizeUrl('javascript:alert(1)')).toBe('#')
  })
})

// =============================================================================
// FORM DATA SANITIZATION TESTS
// =============================================================================

describe('sanitizeFormData', () => {
  it('should sanitize string values', () => {
    const data = { name: '<script>xss</script>' }
    const result = sanitizeFormData(data)
    expect(result.name).toBe('&lt;script&gt;xss&lt;/script&gt;')
  })

  it('should sanitize nested objects', () => {
    const data = { user: { name: '<b>Bold</b>' } }
    const result = sanitizeFormData(data)
    expect(result.user.name).toBe('&lt;b&gt;Bold&lt;/b&gt;')
  })

  it('should sanitize arrays', () => {
    const data = { tags: ['<script>1</script>', '<script>2</script>'] }
    const result = sanitizeFormData(data)
    expect(result.tags[0]).toBe('&lt;script&gt;1&lt;/script&gt;')
  })

  it('should preserve non-string values', () => {
    const data = { count: 42, active: true, empty: null }
    const result = sanitizeFormData(data)
    expect(result.count).toBe(42)
    expect(result.active).toBe(true)
    expect(result.empty).toBe(null)
  })
})

// =============================================================================
// RATE LIMITING TESTS
// =============================================================================

describe('isRateLimited', () => {
  beforeEach(() => {
    // Reset all rate limits before each test
    resetRateLimit('test_key')
  })

  it('should allow requests under the limit', () => {
    expect(isRateLimited('test_key', 3, 60000)).toBe(false)
    expect(isRateLimited('test_key', 3, 60000)).toBe(false)
    expect(isRateLimited('test_key', 3, 60000)).toBe(false)
  })

  it('should block requests over the limit', () => {
    expect(isRateLimited('test_key', 2, 60000)).toBe(false)
    expect(isRateLimited('test_key', 2, 60000)).toBe(false)
    expect(isRateLimited('test_key', 2, 60000)).toBe(true)
  })

  it('should use separate limits for different keys', () => {
    expect(isRateLimited('key_a', 1, 60000)).toBe(false)
    expect(isRateLimited('key_a', 1, 60000)).toBe(true)
    expect(isRateLimited('key_b', 1, 60000)).toBe(false) // Different key
  })
})

describe('getRateLimitRemaining', () => {
  beforeEach(() => {
    resetRateLimit('remaining_test')
  })

  it('should return full limit for new keys', () => {
    expect(getRateLimitRemaining('remaining_test', 5)).toBe(5)
  })

  it('should decrease after attempts', () => {
    isRateLimited('remaining_test', 5, 60000)
    expect(getRateLimitRemaining('remaining_test', 5)).toBe(4)
    
    isRateLimited('remaining_test', 5, 60000)
    expect(getRateLimitRemaining('remaining_test', 5)).toBe(3)
  })

  it('should return 0 when limit is reached', () => {
    for (let i = 0; i < 5; i++) {
      isRateLimited('remaining_test', 5, 60000)
    }
    expect(getRateLimitRemaining('remaining_test', 5)).toBe(0)
  })
})
