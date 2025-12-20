/**
 * =============================================================================
 * CHECKOUT FEATURE - TYPES
 * =============================================================================
 */

// =============================================================================
// CHECKOUT REQUEST/RESPONSE
// =============================================================================

/**
 * Request to create a checkout session
 */
export interface CreateCheckoutRequest {
  raffleId: string
  tickets: number
  email?: string
  phone?: string
  name?: string
}

/**
 * Response from checkout creation
 */
export interface CheckoutResponse {
  checkoutUrl: string
  sessionId: string
  orderId: string
  amount: number
  currency: string
  expiresAt?: string
}

/**
 * Order status
 */
export type OrderStatus = 
  | 'pending'
  | 'processing'
  | 'paid'
  | 'confirmed'
  | 'failed'
  | 'refunded'
  | 'cancelled'

/**
 * Payment record from Supabase
 */
export interface PaymentRecord {
  id: string
  order_id: string
  status: OrderStatus
  amount: number
  currency: string
  provider: 'stripe' | 'paypal' | 'manual'
  created_at: string
  updated_at: string
  metadata?: Record<string, unknown>
}

// =============================================================================
// ORDER TYPES
// =============================================================================

/**
 * Order entity
 */
export interface Order {
  id: string
  raffleId: string
  userId?: string
  status: OrderStatus
  tickets: number
  amount: number
  currency: string
  paymentMethod?: string
  createdAt: string
  paidAt?: string
}

/**
 * Order detail with raffle info
 */
export interface OrderWithRaffle extends Order {
  raffle: {
    id: string
    title: string
    imageUrl?: string
    drawDate?: string
  }
}

// =============================================================================
// TICKET PACKAGE PRICING
// =============================================================================

export interface TicketPackage {
  tickets: number
  price: number
  savings: number
  savingsPercentage: number
  pricePerTicket: number
  name: string
  popular?: boolean
  recommended?: boolean
}

/**
 * Calculate package pricing
 */
export function calculatePackagePricing(
  ticketCount: number,
  basePrice: number = 35
): TicketPackage {
  const packages: Record<number, { price: number; name: string; flags?: { popular?: boolean; recommended?: boolean } }> = {
    1: { price: 35, name: 'El Solitario' },
    3: { price: 95, name: 'El Trío' },
    4: { price: 115, name: 'El Cuarteto' },
    5: { price: 150, name: 'El Combo', flags: { popular: true } },
    10: { price: 290, name: 'El Patrón', flags: { recommended: true } },
  }
  
  const pkg = packages[ticketCount as keyof typeof packages] || {
    price: ticketCount * basePrice,
    name: `${ticketCount} Tickets`,
  }
  
  const fullPrice = ticketCount * basePrice
  const savings = fullPrice - pkg.price
  const savingsPercentage = Math.round((savings / fullPrice) * 100)
  
  return {
    tickets: ticketCount,
    price: pkg.price,
    savings,
    savingsPercentage,
    pricePerTicket: Math.round((pkg.price / ticketCount) * 100) / 100,
    name: pkg.name,
    ...pkg.flags,
  }
}

/**
 * Get all available packages
 */
export function getAvailablePackages(basePrice: number = 35): TicketPackage[] {
  return [1, 3, 4, 5, 10].map((count) => calculatePackagePricing(count, basePrice))
}
