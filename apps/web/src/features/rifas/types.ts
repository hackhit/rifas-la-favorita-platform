/**
 * =============================================================================
 * RIFAS FEATURE - TYPES
 * =============================================================================
 *
 * Type definitions for raffle-related data
 */

// =============================================================================
// RAFFLE TYPES
// =============================================================================

/**
 * Raffle status
 */
export type RaffleStatus = 'draft' | 'active' | 'sold_out' | 'completed' | 'cancelled'

/**
 * Image data from Strapi
 */
export interface StrapiImage {
  data?: {
    id: number
    attributes: {
      url: string
      alternativeText?: string
      width?: number
      height?: number
      formats?: {
        thumbnail?: { url: string }
        small?: { url: string }
        medium?: { url: string }
        large?: { url: string }
      }
    }
  }
}

/**
 * Raffle entity from API
 */
export interface Raffle {
  id: string | number
  attributes: {
    title: string
    description?: string
    price: number
    currency?: string
    totalTickets: number
    soldTickets: number
    status: RaffleStatus
    drawDate?: string
    createdAt: string
    updatedAt: string
    image?: StrapiImage
    slug?: string
    prizes?: Prize[]
  }
}

/**
 * Prize associated with a raffle
 */
export interface Prize {
  position: string
  name: string
  description?: string
  value?: number
  image?: StrapiImage
}

/**
 * Raffle list response from API
 */
export interface RaffleListResponse {
  data: Raffle[]
  meta?: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

/**
 * Single raffle response from API
 */
export interface RaffleDetailResponse {
  data: Raffle
}

// =============================================================================
// FILTERS & PARAMS
// =============================================================================

/**
 * Filters for raffle list query
 */
export interface RaffleListFilters {
  status?: RaffleStatus
  page?: number
  pageSize?: number
  sort?: 'drawDate:asc' | 'drawDate:desc' | 'createdAt:desc'
}

// =============================================================================
// DOMAIN MODELS (Mapped from API)
// =============================================================================

/**
 * Normalized raffle model for UI
 */
export interface RaffleViewModel {
  id: string
  title: string
  description: string
  price: number
  currency: string
  totalTickets: number
  soldTickets: number
  availableTickets: number
  percentageSold: number
  status: RaffleStatus
  isActive: boolean
  isSoldOut: boolean
  drawDate: Date | null
  imageUrl: string | null
  thumbnailUrl: string | null
  slug: string
}

/**
 * Map API response to view model
 */
export function mapRaffleToViewModel(raffle: Raffle, strapiUrl: string = ''): RaffleViewModel {
  const attrs = raffle.attributes
  const availableTickets = attrs.totalTickets - attrs.soldTickets
  
  return {
    id: String(raffle.id),
    title: attrs.title,
    description: attrs.description || '',
    price: attrs.price,
    currency: attrs.currency || 'USD',
    totalTickets: attrs.totalTickets,
    soldTickets: attrs.soldTickets,
    availableTickets,
    percentageSold: Math.round((attrs.soldTickets / attrs.totalTickets) * 100),
    status: attrs.status,
    isActive: attrs.status === 'active',
    isSoldOut: attrs.status === 'sold_out' || availableTickets <= 0,
    drawDate: attrs.drawDate ? new Date(attrs.drawDate) : null,
    imageUrl: attrs.image?.data?.attributes?.url 
      ? `${strapiUrl}${attrs.image.data.attributes.url}` 
      : null,
    thumbnailUrl: attrs.image?.data?.attributes?.formats?.thumbnail?.url
      ? `${strapiUrl}${attrs.image.data.attributes.formats.thumbnail.url}`
      : null,
    slug: attrs.slug || String(raffle.id),
  }
}
