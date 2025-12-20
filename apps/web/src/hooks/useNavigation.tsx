/**
 * =============================================================================
 * NAVIGATION HOOKS
 * =============================================================================
 *
 * Hooks for enhanced navigation UX
 */

import { useEffect, useCallback, useState } from 'react'
import { useLocation, useRouter } from '@tanstack/react-router'

// =============================================================================
// SCROLL TO TOP ON ROUTE CHANGE
// =============================================================================

/**
 * Hook that scrolls to top on route changes
 * Add to root layout or individual pages
 *
 * @example
 * function App() {
 *   useScrollToTop()
 *   return <RouterProvider router={router} />
 * }
 */
export function useScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    // Scroll to top with smooth behavior
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])
}

/**
 * Hook that scrolls to top instantly (no smooth scroll)
 */
export function useScrollToTopInstant() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])
}

// =============================================================================
// SCROLL RESTORATION
// =============================================================================

/**
 * Restores scroll position when navigating back
 * Useful for list pages
 */
export function useScrollRestoration(key: string) {
  const location = useLocation()

  // Save position on unmount
  useEffect(() => {
    const storageKey = `scroll_${key}_${location.pathname}`
    
    // Restore on mount
    const savedPosition = sessionStorage.getItem(storageKey)
    if (savedPosition) {
      const position = parseInt(savedPosition, 10)
      setTimeout(() => {
        window.scrollTo({ top: position, behavior: 'instant' })
      }, 100)
    }

    // Save on unmount
    return () => {
      sessionStorage.setItem(storageKey, String(window.scrollY))
    }
  }, [key, location.pathname])
}

// =============================================================================
// ROUTE LOADING INDICATOR
// =============================================================================

/**
 * Hook to track route loading state
 *
 * @example
 * function LoadingBar() {
 *   const isLoading = useRouteLoading()
 *   if (!isLoading) return null
 *   return <div className="fixed top-0 inset-x-0 h-1 bg-amber-500 animate-pulse" />
 * }
 */
export function useRouteLoading(): boolean {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const unsubscribe = router.subscribe('onBeforeLoad', () => {
      setIsLoading(true)
    })

    return unsubscribe
  }, [router])

  useEffect(() => {
    const unsubscribe = router.subscribe('onLoad', () => {
      setIsLoading(false)
    })

    return unsubscribe
  }, [router])

  return isLoading
}

// =============================================================================
// NAVIGATION HELPERS
// =============================================================================

/**
 * Hook for programmatic navigation with loading state
 */
export function useNavigateWithLoading() {
  const router = useRouter()
  const [isNavigating, setIsNavigating] = useState(false)

  const navigate = useCallback(
    async (to: string) => {
      setIsNavigating(true)
      try {
        await router.navigate({ to })
      } finally {
        setIsNavigating(false)
      }
    },
    [router]
  )

  return { navigate, isNavigating }
}

// =============================================================================
// ROUTE LOADING BAR COMPONENT
// =============================================================================

/**
 * Global loading bar that shows during route transitions
 * Add to root layout
 *
 * @example
 * <RouteLoadingBar />
 */
export function RouteLoadingBar() {
  const isLoading = useRouteLoading()

  if (!isLoading) return null

  return (
    <div className="fixed top-0 inset-x-0 z-50 h-1">
      <div className="h-full bg-amber-500 animate-pulse">
        <div
          className="h-full bg-amber-400"
          style={{
            animation: 'loading-bar 1s ease-in-out infinite',
            transformOrigin: 'left',
          }}
        />
      </div>
      <style>{`
        @keyframes loading-bar {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.5); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  )
}
