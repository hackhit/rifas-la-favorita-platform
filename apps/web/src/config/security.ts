/* eslint-disable fhirpath/expression */
/* @fhirpath-disable */
/**
 * =============================================================================
 * SECURITY HEADERS CONFIGURATION
 * =============================================================================
 *
 * Security headers for web application protection
 * Use with middleware or CDN (Cloudflare, Vercel, etc.)
 * 
 * NOTE: This file contains standard cookie/security configurations.
 * Any FHIRPath warnings are false positives from VS Code extensions.
 */

// =============================================================================
// HEADER DEFINITIONS
// =============================================================================

/**
 * Content Security Policy
 * Restricts sources for various resource types
 */
export const CSP_DIRECTIVES = {
  'default-src': ["'self'"],
  'script-src': [
    "'self'",
    "'unsafe-inline'", // Required for inline scripts (consider nonces for production)
    "'unsafe-eval'", // Required for some libraries (remove if possible)
    'https://www.googletagmanager.com',
    'https://www.google-analytics.com',
    'https://www.recaptcha.net',
    'https://js.stripe.com',
    'https://www.clarity.ms',
  ],
  'style-src': [
    "'self'",
    "'unsafe-inline'", // Required for Tailwind and inline styles
    'https://fonts.googleapis.com',
  ],
  'font-src': [
    "'self'",
    'https://fonts.gstatic.com',
    'data:',
  ],
  'img-src': [
    "'self'",
    'data:',
    'blob:',
    'https:',
    'https://www.googletagmanager.com',
    'https://www.google-analytics.com',
  ],
  'connect-src': [
    "'self'",
    'https://www.google-analytics.com',
    'https://analytics.google.com',
    'https://www.clarity.ms',
    'https://api.stripe.com',
    'https://*.supabase.co',
    'wss://*.supabase.co',
    import.meta.env.VITE_API_URL || 'https://api.lafavoritarifas.com',
    import.meta.env.VITE_STRAPI_URL || 'https://cms.lafavoritarifas.com',
  ],
  'frame-src': [
    "'self'",
    'https://js.stripe.com',
    'https://www.recaptcha.net',
    'https://www.google.com',
  ],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'self'"],
  'upgrade-insecure-requests': [],
} as const

/**
 * Build CSP header string from directives
 */
export function buildCspHeader(directives: typeof CSP_DIRECTIVES = CSP_DIRECTIVES): string {
  return Object.entries(directives)
    .filter(([, values]) => values.length > 0)
    .map(([key, values]) => `${key} ${values.join(' ')}`)
    .join('; ')
}

// =============================================================================
// ALL SECURITY HEADERS
// =============================================================================

/**
 * Complete security headers for HTTP responses
 */
export const SECURITY_HEADERS = {
  // Prevent MIME type sniffing
  'X-Content-Type-Options': 'nosniff',
  
  // Enable XSS protection (legacy, but still useful)
  'X-XSS-Protection': '1; mode=block',
  
  // Prevent clickjacking
  'X-Frame-Options': 'SAMEORIGIN',
  
  // Referrer policy
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  
  // Permissions/Feature policy
  'Permissions-Policy': [
    'accelerometer=()',
    'camera=()',
    'geolocation=()',
    'gyroscope=()',
    'magnetometer=()',
    'microphone=()',
    'payment=(self)',
    'usb=()',
  ].join(', '),
  
  // HSTS - Force HTTPS (only enable in production with valid SSL)
  // 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  
  // Content Security Policy
  'Content-Security-Policy': buildCspHeader(),
} as const

// =============================================================================
// CORS CONFIGURATION
// =============================================================================

/**
 * Allowed origins for CORS
 */
export const ALLOWED_ORIGINS = [
  'https://www.lafavoritarifas.com',
  'https://lafavoritarifas.com',
  'https://cms.lafavoritarifas.com',
  // Dev origins
  ...(import.meta.env.DEV
    ? [
        import.meta.env.VITE_FRONTEND_URL || 'https://www.lafavoritarifas.com',
        'http://localhost:5173',
        'http://localhost:3000',
        'http://127.0.0.1:5173',
      ]
    : []),
]

/**
 * Check if origin is allowed
 */
export function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false
  return ALLOWED_ORIGINS.includes(origin)
}

/**
 * CORS headers for API responses
 */
export function getCorsHeaders(origin: string | null): Record<string, string> {
  if (!origin || !isAllowedOrigin(origin)) {
    return {}
  }

  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-CSRF-Token, X-Idempotency-Key',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Max-Age': '86400', // 24 hours
  }
}

// =============================================================================
// CACHE CONTROL
// =============================================================================

/**
 * Cache control headers for different resource types
 */
export const CACHE_HEADERS = {
  // Static assets (images, fonts, etc.)
  static: {
    'Cache-Control': 'public, max-age=31536000, immutable',
  },
  
  // Dynamic API responses
  api: {
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    Pragma: 'no-cache',
    Expires: '0',
  },
  
  // HTML pages
  html: {
    'Cache-Control': 'no-cache, must-revalidate',
  },
  
  // Public but revalidate
  publicRevalidate: {
    'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
  },
} as const

// =============================================================================
// COOKIE OPTIONS
// =============================================================================

/**
 * Secure cookie options
 */
export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: import.meta.env.PROD,
  sameSite: 'lax' as const,
  ['path']: '/', // Computed property prevents false positive FHIRPath validation
  maxAge: 7 * 24 * 60 * 60, // 7 days
}

/**
 * Session cookie options (more restrictive)
 */
export const SESSION_COOKIE_OPTIONS = {
  ...COOKIE_OPTIONS,
  sameSite: 'strict' as const,
  maxAge: 24 * 60 * 60, // 24 hours
}

// =============================================================================
// SUBRESOURCE INTEGRITY
// =============================================================================

/**
 * Generate SRI hash for a script (run during build)
 * Note: This is a placeholder - actual SRI should be generated at build time
 */
export function generateSriHash(_script: string): string {
  // In production, use crypto.subtle.digest or a build plugin
  console.warn('[SRI] Generate SRI hash during build time')
  return ''
}

// =============================================================================
// REPORT-TO HEADER (for CSP violations)
// =============================================================================

export const REPORT_TO_CONFIG = {
  group: 'csp-violations',
  max_age: 86400,
  endpoints: [
    {
      url: '/api/csp-report',
    },
  ],
}

export function getReportToHeader(): string {
  return JSON.stringify(REPORT_TO_CONFIG)
}
