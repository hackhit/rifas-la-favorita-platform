import * as Sentry from '@sentry/tanstackstart-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'

// =============================================================================
// QUERY CLIENT CONFIGURATION
// =============================================================================

/**
 * Creates a QueryClient with enterprise-grade defaults
 * - Stale time: 5 minutes (data stays fresh)
 * - GC time: 30 minutes (cache persists)
 * - Retry: 2 attempts with exponential backoff
 * - Error handling: Reports to Sentry
 */
function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Data freshness
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
        
        // Retry with exponential backoff
        retry: 2,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
        
        // Refetch behavior
        refetchOnWindowFocus: false, // Disable aggressive refetching
        refetchOnReconnect: true,
        refetchOnMount: true,
        
        // Network mode
        networkMode: 'offlineFirst', // Good for PWA
      },
      mutations: {
        // Retry once for mutations
        retry: 1,
        retryDelay: 1000,
        
        // Global error handler for mutations
        onError: (error) => {
          // Log mutations errors
          console.error('[Mutation Error]', error)
          
          // Report to Sentry
          Sentry.captureException(error, {
            tags: { type: 'mutation_error' },
          })
        },
      },
    },
  })
}

// =============================================================================
// CONTEXT
// =============================================================================

export function getContext() {
  const queryClient = createQueryClient()
  return {
    queryClient,
  }
}

// =============================================================================
// PROVIDER
// =============================================================================

export function Provider({
  children,
  queryClient,
}: {
  children: ReactNode
  queryClient: QueryClient
}) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

// =============================================================================
// QUERY KEYS FACTORY
// =============================================================================

/**
 * Centralized query keys for type-safe cache management
 * Use these in all useQuery/useMutation calls for consistent invalidation
 */
export const queryKeys = {
  // Raffles / Sorteos
  raffles: {
    all: ['raffles'] as const,
    lists: () => [...queryKeys.raffles.all, 'list'] as const,
    list: (filters?: { status?: string }) => [...queryKeys.raffles.lists(), filters] as const,
    details: () => [...queryKeys.raffles.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.raffles.details(), id] as const,
  },
  
  // Tickets
  tickets: {
    all: ['tickets'] as const,
    availability: (raffleId: string) => [...queryKeys.tickets.all, 'availability', raffleId] as const,
    user: (userId: string) => [...queryKeys.tickets.all, 'user', userId] as const,
  },
  
  // Orders / Órdenes
  orders: {
    all: ['orders'] as const,
    lists: () => [...queryKeys.orders.all, 'list'] as const,
    list: (userId: string) => [...queryKeys.orders.lists(), userId] as const,
    detail: (orderId: string) => [...queryKeys.orders.all, 'detail', orderId] as const,
  },
  
  // User / Usuario
  user: {
    all: ['user'] as const,
    profile: () => [...queryKeys.user.all, 'profile'] as const,
  },
  
  // Payments
  payments: {
    all: ['payments'] as const,
    status: (orderId: string) => [...queryKeys.payments.all, 'status', orderId] as const,
  },
} as const

