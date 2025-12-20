/**
 * =============================================================================
 * RIFAS LA FAVORITA - CENTRALIZED CONSTANTS
 * =============================================================================
 * 
 * Single source of truth for all configuration values.
 * Avoid hardcoding values across the codebase.
 */

// =============================================================================
// CONTACT INFORMATION
// =============================================================================

/**
 * WhatsApp numbers for customer support
 * Used throughout the app for contact buttons and widgets
 */
export const WHATSAPP_NUMBERS = [
  '584262750225',
  '584165424374', 
  '584167452305',
] as const

/**
 * Get a random WhatsApp number for load balancing
 */
export function getRandomWhatsAppNumber(): string {
  return WHATSAPP_NUMBERS[Math.floor(Math.random() * WHATSAPP_NUMBERS.length)]
}

/**
 * Build a WhatsApp URL with pre-filled message
 */
export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const phone = phoneNumber || getRandomWhatsAppNumber()
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phone}?text=${encodedMessage}`
}

// =============================================================================
// PRICING
// =============================================================================

/**
 * Ticket pricing configuration
 */
export const PRICING = {
  SINGLE_TICKET: 35,
  PACKAGES: [
    { tickets: 1, price: 35, savings: 0, name: 'El Solitario' },
    { tickets: 3, price: 95, savings: 10, name: 'El Trío' },
    { tickets: 4, price: 115, savings: 25, name: 'El Cuarteto' },
    { tickets: 5, price: 150, savings: 25, name: 'El Combo', popular: true },
    { tickets: 10, price: 290, savings: 60, name: 'El Patrón', recommended: true },
  ],
  CURRENCY: 'USD',
  CURRENCY_SYMBOL: '$',
} as const

// =============================================================================
// ROUTES
// =============================================================================

/**
 * Application routes
 * Use these instead of hardcoded strings for type safety
 */
export const ROUTES = {
  // Public
  HOME: '/',
  ABOUT: '/nosotros',
  RAFFLES: '/sorteos',
  RAFFLE_DETAIL: (id: string) => `/sorteos/${id}` as const,
  WINNERS: '/ganadores',
  RESULTS: '/resultados',
  CONTACT: '/contacto',
  HELP: '/ayuda',
  RESPONSIBLE_GAMING: '/juego-responsable',
  TERMS: '/terminos',
  PRIVACY: '/privacidad',
  
  // Auth
  LOGIN: '/login',
  REGISTER: '/registro',
  
  // Protected
  PROFILE: '/perfil',
  MY_TICKETS: '/mis-tickets',
  CHECKOUT: (raffleId: string) => `/checkout/${raffleId}` as const,
  CHECKOUT_SUCCESS: '/checkout/success',
  CHECKOUT_CANCEL: '/checkout/cancel',
  
  // Admin
  ADMIN: '/admin',
} as const

// =============================================================================
// API ENDPOINTS
// =============================================================================

/**
 * API endpoint paths
 */
export const API = {
  AUTH: {
    LOGIN: '/api/auth/local',
    REGISTER: '/api/auth/local/register',
    ME: '/api/users/me',
    REFRESH: '/api/auth/refresh',
  },
  RAFFLES: {
    LIST: '/api/raffles',
    DETAIL: (id: string) => `/api/raffles/${id}`,
  },
  TICKETS: {
    AVAILABILITY: (raffleId: string) => `/api/tickets/availability/${raffleId}`,
    PURCHASE: '/api/tickets/purchase',
  },
  ORDERS: {
    LIST: '/api/orders',
    DETAIL: (id: string) => `/api/orders/${id}`,
  },
  CHECKOUT: {
    CREATE: '/api/billing/checkout',
  },
} as const

// =============================================================================
// EXTERNAL SERVICES
// =============================================================================

/**
 * Social media URLs
 */
export const SOCIAL = {
  FACEBOOK: 'https://www.facebook.com/rifaslafavorita',
  INSTAGRAM: 'https://www.instagram.com/rifaslafavorita',
  TWITTER: 'https://www.x.com/rifaslafavorita',
} as const

// =============================================================================
// LIMITS & THRESHOLDS
// =============================================================================

export const LIMITS = {
  MAX_TICKETS_PER_ORDER: 100,
  MIN_TICKETS_PER_ORDER: 1,
  CHECKOUT_TIMEOUT_MS: 30 * 60 * 1000, // 30 minutes
  SESSION_TIMEOUT_MS: 24 * 60 * 60 * 1000, // 24 hours
  API_TIMEOUT_MS: 10000, // 10 seconds
  API_RETRY_COUNT: 3,
} as const

// =============================================================================
// MESSAGES
// =============================================================================

/**
 * Default messages for WhatsApp and forms
 */
export const MESSAGES = {
  WHATSAPP: {
    BUY_TICKET: 'quiero mi tickets con mi oferta respectiva y las formas de pago',
    SUPPORT: 'Hola, necesito ayuda con mi compra',
    ERROR_REPORT: 'Hola, tuve un error en la página',
  },
} as const
