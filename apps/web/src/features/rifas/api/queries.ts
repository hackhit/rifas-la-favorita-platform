/**
 * =============================================================================
 * RIFAS FEATURE - QUERIES
 * =============================================================================
 *
 * TanStack Query hooks for fetching raffle data
 */

import { useQuery, useSuspenseQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/integrations/tanstack-query/root-provider'
import { api } from '@/lib/api'
import {
  type RaffleListResponse,
  type RaffleDetailResponse,
  type RaffleListFilters,
  mapRaffleToViewModel,
} from '../types'

// =============================================================================
// CONSTANTS
// =============================================================================

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || ''

// =============================================================================
// LIST QUERIES
// =============================================================================

/**
 * Fetch all raffles with optional filters
 */
export function useRaffles(filters?: RaffleListFilters) {
  return useQuery({
    queryKey: queryKeys.raffles.list(filters),
    queryFn: async () => {
      const params = new URLSearchParams()
      
      if (filters?.status) {
        params.append('filters[status][$eq]', filters.status)
      }
      if (filters?.page) {
        params.append('pagination[page]', String(filters.page))
      }
      if (filters?.pageSize) {
        params.append('pagination[pageSize]', String(filters.pageSize))
      }
      if (filters?.sort) {
        params.append('sort', filters.sort)
      }
      
      // Always include image
      params.append('populate', 'image')
      
      const queryString = params.toString()
      const url = `/sorteos${queryString ? `?${queryString}` : ''}`
      
      return api.get<RaffleListResponse>(url)
    },
    staleTime: 1000 * 60 * 2, // 2 minutes for list
    select: (data) => ({
      raffles: data.data.map((r) => mapRaffleToViewModel(r, STRAPI_URL)),
      pagination: data.meta?.pagination,
    }),
  })
}

/**
 * Fetch only active raffles
 */
export function useActiveRaffles() {
  return useRaffles({ status: 'active', sort: 'drawDate:asc' })
}

// =============================================================================
// DETAIL QUERIES
// =============================================================================

/**
 * Fetch a single raffle by ID
 */
export function useRaffle(id: string) {
  return useQuery({
    queryKey: queryKeys.raffles.detail(id),
    queryFn: async () => {
      return api.get<RaffleDetailResponse>(`/sorteos/${id}?populate=image,prizes`)
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes for detail
    select: (data) => mapRaffleToViewModel(data.data, STRAPI_URL),
  })
}

/**
 * Suspense version for route loaders
 */
export function useRaffleSuspense(id: string) {
  return useSuspenseQuery({
    queryKey: queryKeys.raffles.detail(id),
    queryFn: async () => {
      return api.get<RaffleDetailResponse>(`/sorteos/${id}?populate=image,prizes`)
    },
    staleTime: 1000 * 60 * 5,
    select: (data) => mapRaffleToViewModel(data.data, STRAPI_URL),
  })
}

// =============================================================================
// PREFETCH FUNCTIONS (for route loaders)
// =============================================================================

/**
 * Prefetch a raffle for route loaders
 */
export function prefetchRaffle(queryClient: ReturnType<typeof useQueryClient>, id: string) {
  return queryClient.prefetchQuery({
    queryKey: queryKeys.raffles.detail(id),
    queryFn: async () => {
      return api.get<RaffleDetailResponse>(`/sorteos/${id}?populate=image,prizes`)
    },
    staleTime: 1000 * 60 * 5,
  })
}

/**
 * Prefetch active raffles for homepage
 */
export function prefetchActiveRaffles(queryClient: ReturnType<typeof useQueryClient>) {
  return queryClient.prefetchQuery({
    queryKey: queryKeys.raffles.list({ status: 'active' }),
    queryFn: async () => {
      return api.get<RaffleListResponse>('/sorteos?filters[status][$eq]=active&populate=image')
    },
    staleTime: 1000 * 60 * 2,
  })
}

// =============================================================================
// TICKET AVAILABILITY
// =============================================================================

/**
 * Fetch ticket availability for a raffle
 */
export function useTicketAvailability(raffleId: string) {
  return useQuery({
    queryKey: queryKeys.tickets.availability(raffleId),
    queryFn: async () => {
      return api.get<{ available: number; total: number; sold: number }>(
        `/sorteos/${raffleId}/availability`
      )
    },
    enabled: !!raffleId,
    staleTime: 1000 * 30, // 30 seconds - tickets sell fast!
    refetchInterval: 1000 * 60, // Refetch every minute
  })
}
