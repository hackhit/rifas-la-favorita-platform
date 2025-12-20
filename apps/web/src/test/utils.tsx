/**
 * =============================================================================
 * TEST UTILITIES
 * =============================================================================
 *
 * Custom render methods and utilities for testing
 */

import { type ReactElement, type ReactNode } from 'react'
import { render, type RenderOptions, type RenderResult } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastProvider } from '@/components/Toast'
import { AuthProvider } from '@/lib/auth'

// =============================================================================
// QUERY CLIENT FOR TESTS
// =============================================================================

/**
 * Create a fresh QueryClient for each test
 */
export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
        staleTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  })
}

// =============================================================================
// TEST PROVIDERS
// =============================================================================

interface TestProvidersProps {
  children: ReactNode
  queryClient?: QueryClient
}

/**
 * Wrapper with all providers needed for testing
 */
export function TestProviders({ children, queryClient }: TestProvidersProps) {
  const client = queryClient || createTestQueryClient()

  return (
    <QueryClientProvider client={client}>
      <AuthProvider>
        <ToastProvider>
          {children}
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}

// =============================================================================
// CUSTOM RENDER
// =============================================================================

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  queryClient?: QueryClient
}

/**
 * Custom render method with providers
 *
 * @example
 * const { getByText } = renderWithProviders(<MyComponent />)
 */
export function renderWithProviders(
  ui: ReactElement,
  options: CustomRenderOptions = {}
): RenderResult & { queryClient: QueryClient } {
  const { queryClient = createTestQueryClient(), ...renderOptions } = options

  const Wrapper = ({ children }: { children: ReactNode }) => (
    <TestProviders queryClient={queryClient}>{children}</TestProviders>
  )

  const result = render(ui, { wrapper: Wrapper, ...renderOptions })

  return {
    ...result,
    queryClient,
  }
}

// =============================================================================
// MOCK FACTORIES
// =============================================================================

/**
 * Create a mock user
 */
export function createMockUser(overrides = {}) {
  return {
    id: 1,
    username: 'testuser',
    email: 'test@example.com',
    confirmed: true,
    blocked: false,
    role: {
      id: 1,
      name: 'Authenticated',
      type: 'authenticated' as const,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

/**
 * Create a mock raffle
 */
export function createMockRaffle(overrides = {}) {
  return {
    id: '1',
    title: 'Test Raffle',
    description: 'A test raffle for testing',
    price: 35,
    currency: 'USD',
    totalTickets: 1000,
    soldTickets: 250,
    availableTickets: 750,
    percentageSold: 25,
    status: 'active' as const,
    isActive: true,
    isSoldOut: false,
    drawDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    imageUrl: null,
    thumbnailUrl: null,
    slug: 'test-raffle',
    ...overrides,
  }
}

/**
 * Create a mock ticket
 */
export function createMockTicket(overrides = {}) {
  return {
    id: '1',
    code: 'ABC123',
    claimed: false,
    purchasedAt: new Date().toISOString(),
    raffleId: '1',
    ...overrides,
  }
}

// =============================================================================
// ASYNC UTILITIES
// =============================================================================

/**
 * Wait for a condition to be true
 */
export async function waitFor(
  condition: () => boolean,
  timeout = 5000,
  interval = 100
): Promise<void> {
  const startTime = Date.now()
  
  while (!condition()) {
    if (Date.now() - startTime > timeout) {
      throw new Error('waitFor timeout')
    }
    await new Promise((resolve) => setTimeout(resolve, interval))
  }
}

/**
 * Wait for next tick
 */
export function nextTick(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

/**
 * Flush all pending promises
 */
export async function flushPromises(): Promise<void> {
  await new Promise((resolve) => setImmediate(resolve))
}

// =============================================================================
// FORM TESTING UTILITIES
// =============================================================================

/**
 * Fill in a form field by label
 */
export async function fillField(
  container: HTMLElement,
  labelText: string | RegExp,
  value: string
): Promise<void> {
  const { getByLabelText } = await import('@testing-library/react')
  const { fireEvent } = await import('@testing-library/react')
  
  const input = getByLabelText(container, labelText)
  fireEvent.change(input, { target: { value } })
}

/**
 * Submit a form
 */
export async function submitForm(form: HTMLFormElement): Promise<void> {
  const { fireEvent } = await import('@testing-library/react')
  fireEvent.submit(form)
}

// =============================================================================
// RE-EXPORTS
// =============================================================================

export * from '@testing-library/react'
export { userEvent } from '@testing-library/user-event'
