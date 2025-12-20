/**
 * =============================================================================
 * VITEST SETUP
 * =============================================================================
 *
 * Global setup for all tests - runs before each test file
 */

import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// =============================================================================
// CLEANUP
// =============================================================================

// Cleanup after each test
afterEach(() => {
  cleanup()
})

// =============================================================================
// GLOBAL MOCKS
// =============================================================================

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: vi.fn(),
})

// Mock IntersectionObserver
global.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}))

// Mock ResizeObserver
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}))

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  }
})()
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

// Mock sessionStorage
const sessionStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  }
})()
Object.defineProperty(window, 'sessionStorage', { value: sessionStorageMock })

// =============================================================================
// ENVIRONMENT VARIABLES
// =============================================================================

// Set test environment variables
vi.stubEnv('VITE_API_URL', 'http://localhost:1337')
vi.stubEnv('VITE_STRAPI_URL', 'http://localhost:1337')
vi.stubEnv('VITE_SUPABASE_URL', 'http://localhost:54321')
vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key')

// =============================================================================
// CONSOLE SUPPRESSION
// =============================================================================

// Optionally suppress console warnings/errors during tests
// Uncomment if tests produce too much noise
// beforeAll(() => {
//   vi.spyOn(console, 'warn').mockImplementation(() => {})
//   vi.spyOn(console, 'error').mockImplementation(() => {})
// })
