/**
 * =============================================================================
 * MEDIA QUERY HOOKS
 * =============================================================================
 *
 * Responsive hooks for screen size detection
 */

import { useState, useEffect } from 'react'

// =============================================================================
// CORE HOOK
// =============================================================================

/**
 * Hook that returns true if the media query matches
 *
 * @example
 * const isMobile = useMediaQuery('(max-width: 768px)')
 * const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const mediaQueryList = window.matchMedia(query)
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }

    // Set initial value
    setMatches(mediaQueryList.matches)

    // Add listener (using addListener for older browser support)
    if (mediaQueryList.addEventListener) {
      mediaQueryList.addEventListener('change', listener)
    } else {
      mediaQueryList.addListener(listener)
    }

    return () => {
      if (mediaQueryList.removeEventListener) {
        mediaQueryList.removeEventListener('change', listener)
      } else {
        mediaQueryList.removeListener(listener)
      }
    }
  }, [query])

  return matches
}

// =============================================================================
// PRESET HOOKS (Tailwind breakpoints)
// =============================================================================

/** Mobile devices (< 640px) */
export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 639px)')
}

/** Tablet devices (640px - 1023px) */
export function useIsTablet(): boolean {
  return useMediaQuery('(min-width: 640px) and (max-width: 1023px)')
}

/** Desktop devices (>= 1024px) */
export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 1024px)')
}

/** Small screens (< 768px) */
export function useIsSmallScreen(): boolean {
  return useMediaQuery('(max-width: 767px)')
}

/** Medium screens (768px - 1279px) */
export function useIsMediumScreen(): boolean {
  return useMediaQuery('(min-width: 768px) and (max-width: 1279px)')
}

/** Large screens (>= 1280px) */
export function useIsLargeScreen(): boolean {
  return useMediaQuery('(min-width: 1280px)')
}

// =============================================================================
// PREFERENCE HOOKS
// =============================================================================

/** User prefers dark mode */
export function usePrefersDarkMode(): boolean {
  return useMediaQuery('(prefers-color-scheme: dark)')
}

/** User prefers reduced motion */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

/** User prefers high contrast */
export function usePrefersHighContrast(): boolean {
  return useMediaQuery('(prefers-contrast: more)')
}

// =============================================================================
// BREAKPOINTS OBJECT
// =============================================================================

/**
 * Hook that returns all breakpoint states
 *
 * @example
 * const breakpoints = useBreakpoints()
 * if (breakpoints.isMobile) {
 *   // Render mobile layout
 * }
 */
export function useBreakpoints() {
  return {
    isMobile: useIsMobile(),
    isTablet: useIsTablet(),
    isDesktop: useIsDesktop(),
    isSmallScreen: useIsSmallScreen(),
    isMediumScreen: useIsMediumScreen(),
    isLargeScreen: useIsLargeScreen(),
  }
}

// =============================================================================
// ORIENTATION
// =============================================================================

/** Device is in portrait mode */
export function useIsPortrait(): boolean {
  return useMediaQuery('(orientation: portrait)')
}

/** Device is in landscape mode */
export function useIsLandscape(): boolean {
  return useMediaQuery('(orientation: landscape)')
}

// =============================================================================
// HOVER CAPABILITY
// =============================================================================

/** Device supports hover (desktop) */
export function useCanHover(): boolean {
  return useMediaQuery('(hover: hover)')
}

/** Device is touch-only (no hover) */
export function useIsTouchDevice(): boolean {
  return useMediaQuery('(hover: none)')
}
