/**
 * =============================================================================
 * MEDIA QUERY HOOKS TESTS
 * =============================================================================
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import {
  useMediaQuery,
  useIsMobile,
  useIsDesktop,
  usePrefersReducedMotion,
} from '@/hooks/useMediaQuery'

// =============================================================================
// MOCK SETUP
// =============================================================================

type MediaQueryListener = (event: MediaQueryListEvent) => void

let mediaQueryListeners: Map<string, Set<MediaQueryListener>>
let mediaQueryMatches: Map<string, boolean>

beforeEach(() => {
  mediaQueryListeners = new Map()
  mediaQueryMatches = new Map()

  // Reset matchMedia mock
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => {
      if (!mediaQueryListeners.has(query)) {
        mediaQueryListeners.set(query, new Set())
      }

      return {
        matches: mediaQueryMatches.get(query) || false,
        media: query,
        onchange: null,
        addListener: vi.fn((listener: MediaQueryListener) => {
          mediaQueryListeners.get(query)?.add(listener)
        }),
        removeListener: vi.fn((listener: MediaQueryListener) => {
          mediaQueryListeners.get(query)?.delete(listener)
        }),
        addEventListener: vi.fn((event: string, listener: MediaQueryListener) => {
          if (event === 'change') {
            mediaQueryListeners.get(query)?.add(listener)
          }
        }),
        removeEventListener: vi.fn((event: string, listener: MediaQueryListener) => {
          if (event === 'change') {
            mediaQueryListeners.get(query)?.delete(listener)
          }
        }),
        dispatchEvent: vi.fn(),
      }
    }),
  })
})

// Helper to simulate media query change
function simulateMediaQueryChange(query: string, matches: boolean) {
  mediaQueryMatches.set(query, matches)
  const listeners = mediaQueryListeners.get(query)
  listeners?.forEach((listener) => {
    listener({ matches, media: query } as MediaQueryListEvent)
  })
}

// =============================================================================
// TESTS
// =============================================================================

describe('useMediaQuery', () => {
  it('should return false by default', () => {
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'))
    expect(result.current).toBe(false)
  })

  it('should return true when query matches', () => {
    mediaQueryMatches.set('(min-width: 768px)', true)
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'))
    expect(result.current).toBe(true)
  })

  it('should update when media query changes', () => {
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'))
    
    expect(result.current).toBe(false)
    
    act(() => {
      simulateMediaQueryChange('(min-width: 768px)', true)
    })
    
    expect(result.current).toBe(true)
  })
})

describe('useIsMobile', () => {
  it('should return true for mobile viewport', () => {
    mediaQueryMatches.set('(max-width: 639px)', true)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)
  })

  it('should return false for desktop viewport', () => {
    mediaQueryMatches.set('(max-width: 639px)', false)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })
})

describe('useIsDesktop', () => {
  it('should return true for desktop viewport', () => {
    mediaQueryMatches.set('(min-width: 1024px)', true)
    const { result } = renderHook(() => useIsDesktop())
    expect(result.current).toBe(true)
  })

  it('should return false for mobile viewport', () => {
    mediaQueryMatches.set('(min-width: 1024px)', false)
    const { result } = renderHook(() => useIsDesktop())
    expect(result.current).toBe(false)
  })
})

describe('usePrefersReducedMotion', () => {
  it('should return true when user prefers reduced motion', () => {
    mediaQueryMatches.set('(prefers-reduced-motion: reduce)', true)
    const { result } = renderHook(() => usePrefersReducedMotion())
    expect(result.current).toBe(true)
  })

  it('should return false when user does not prefer reduced motion', () => {
    mediaQueryMatches.set('(prefers-reduced-motion: reduce)', false)
    const { result } = renderHook(() => usePrefersReducedMotion())
    expect(result.current).toBe(false)
  })
})
