/**
 * =============================================================================
 * AUTH ROUTE LOADERS
 * =============================================================================
 *
 * Route-level authentication guards using TanStack Router loaders.
 * These functions are used in route `beforeLoad` to protect routes.
 *
 * Benefits over useEffect-based guards:
 * - No flash of protected content
 * - Server-side validation
 * - Proper loading states
 * - Type-safe redirects
 */

import { redirect } from '@tanstack/react-router'

// =============================================================================
// TYPES
// =============================================================================

export interface AuthLoaderContext {
  isAuthenticated: boolean
  userId?: string
  userRole?: 'user' | 'admin' | 'superadmin'
}

// =============================================================================
// TOKEN UTILITIES
// =============================================================================

/**
 * Check if we're running on the server
 */
function isServer(): boolean {
  return typeof window === 'undefined'
}

/**
 * Get the authentication token from storage
 * Returns null on server or if no token exists
 */
function getStoredToken(): string | null {
  if (isServer()) return null
  return localStorage.getItem('token')
}

/**
 * Parse JWT token payload without verification
 * Note: This is for client-side routing only, actual auth is validated server-side
 */
function parseJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const payload = parts[1]
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decoded)
  } catch {
    return null
  }
}

/**
 * Check if a JWT token is expired
 */
function isTokenExpired(token: string): boolean {
  const payload = parseJwtPayload(token)
  if (!payload || typeof payload.exp !== 'number') return true
  return payload.exp * 1000 < Date.now()
}

/**
 * Extract user info from token
 */
function getUserFromToken(token: string): { id: string; role: string } | null {
  const payload = parseJwtPayload(token)
  if (!payload) return null

  return {
    id: (payload.id as string) || (payload.sub as string) || '',
    role: ((payload.role as { type?: string })?.type as string) || (payload.role as string) || 'user',
  }
}

// =============================================================================
// AUTH CONTEXT HELPER
// =============================================================================

/**
 * Get current authentication state
 * Can be used in loaders to check auth status
 */
export function getAuthContext(): AuthLoaderContext {
  const token = getStoredToken()

  if (!token || isTokenExpired(token)) {
    return { isAuthenticated: false }
  }

  const user = getUserFromToken(token)
  if (!user) {
    return { isAuthenticated: false }
  }

  return {
    isAuthenticated: true,
    userId: user.id,
    userRole: user.role as 'user' | 'admin' | 'superadmin',
  }
}

// =============================================================================
// ROUTE GUARDS
// =============================================================================

interface RequireAuthOptions {
  /** Redirect path if not authenticated (default: /login) */
  redirectTo?: string
}

/**
 * Require authentication for a route
 * Use in route's `beforeLoad` option
 *
 * @example
 * export const Route = createFileRoute('/perfil')({
 *   beforeLoad: () => requireAuth(),
 *   component: ProfilePage,
 * })
 *
 * @example
 * // With custom redirect
 * beforeLoad: () => requireAuth({ redirectTo: '/registro' })
 */
export function requireAuth(options: RequireAuthOptions = {}): AuthLoaderContext {
  const { redirectTo = '/login' } = options
  const auth = getAuthContext()

  if (!auth.isAuthenticated) {
    // Build redirect URL with return path
    const currentPath = !isServer() ? window.location.pathname : '/'
    const searchParams = new URLSearchParams({ redirect: currentPath })

    throw redirect({
      to: redirectTo,
      search: Object.fromEntries(searchParams),
    })
  }

  return auth
}

/**
 * Require admin role for a route
 * Redirects to login if not authenticated, or home if not admin
 *
 * @example
 * export const Route = createFileRoute('/admin')({
 *   beforeLoad: () => requireAdmin(),
 *   component: AdminDashboard,
 * })
 */
export function requireAdmin(): AuthLoaderContext {
  const auth = requireAuth() // First check if authenticated

  if (auth.userRole !== 'admin' && auth.userRole !== 'superadmin') {
    throw redirect({
      to: '/',
      search: { error: 'unauthorized' },
    })
  }

  return auth
}

/**
 * Redirect authenticated users away from auth pages
 * Use for login/register pages
 *
 * @example
 * export const Route = createFileRoute('/login')({
 *   beforeLoad: ({ search }) => redirectIfAuthenticated(search.redirect),
 *   component: LoginPage,
 * })
 */
export function redirectIfAuthenticated(redirectTo?: string): null {
  const auth = getAuthContext()

  if (auth.isAuthenticated) {
    throw redirect({
      to: redirectTo || '/',
    })
  }

  return null
}

// =============================================================================
// LOADER DATA TYPES
// =============================================================================

/**
 * Type for protected route loader data
 */
export type ProtectedRouteData = {
  auth: AuthLoaderContext
}

/**
 * Type for optional auth route loader data
 */
export type OptionalAuthRouteData = {
  auth: AuthLoaderContext | null
}
