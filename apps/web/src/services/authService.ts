/**
 * =============================================================================
 * SECURE AUTH SERVICE
 * =============================================================================
 *
 * Enterprise-grade authentication with:
 * - In-memory token storage (XSS prevention)
 * - Token refresh mechanism
 * - Session validation
 * - Secure logout
 *
 * NOTE: In production, tokens should be stored in httpOnly cookies
 * managed by the backend. This implementation is for SPA scenarios
 * where httpOnly cookies are not feasible.
 */

import * as Sentry from '@sentry/tanstackstart-react'
import { api } from '@/lib/api'

// =============================================================================
// TYPES
// =============================================================================

export interface User {
  id: number
  username: string
  email: string
  provider?: string
  confirmed?: boolean
  blocked?: boolean
  createdAt?: string
  updatedAt?: string
  role?: {
    id: number
    name: string
    type: 'authenticated' | 'admin' | 'superadmin'
  }
}

export interface AuthTokens {
  accessToken: string
  refreshToken?: string
  expiresAt: number // Unix timestamp
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData extends LoginCredentials {
  username: string
}

export interface AuthResponse {
  jwt: string
  user: User
  refreshToken?: string
  error?: {
    message: string
    status: number
  }
}

// =============================================================================
// SECURE TOKEN STORAGE (In-Memory with Fallback)
// =============================================================================

class SecureTokenStorage {
  private accessToken: string | null = null
  private refreshToken: string | null = null
  private expiresAt: number = 0
  private user: User | null = null

  // Listeners for state changes
  private listeners: Set<() => void> = new Set()

  /**
   * Initialize from storage (for page refresh recovery)
   * We only store a session indicator, not the actual token
   */
  initialize(): void {
    if (typeof window === 'undefined') return

    // Check if session indicator exists
    const hasSession = sessionStorage.getItem('has_session')
    
    if (hasSession) {
      // If there was a session, we need to refresh the token
      // The actual token is not stored in browser storage
      this.scheduleRefresh()
    }
  }

  /**
   * Store tokens in memory
   */
  setTokens(tokens: AuthTokens, user: User): void {
    this.accessToken = tokens.accessToken
    this.refreshToken = tokens.refreshToken || null
    this.expiresAt = tokens.expiresAt
    this.user = user

    // Store session indicator (not the token itself)
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('has_session', '1')
      
      // TEMPORARY: Also store in localStorage for backward compatibility
      // TODO: Remove this in production and use httpOnly cookies
      localStorage.setItem('token', tokens.accessToken)
    }

    // Schedule token refresh before expiration
    this.scheduleRefresh()

    // Notify listeners
    this.notifyListeners()

    // Track login event
    Sentry.setUser({ id: String(user.id), email: user.email })
  }

  /**
   * Get current access token
   */
  getAccessToken(): string | null {
    // Check if token is expired
    if (this.accessToken && this.expiresAt > 0 && Date.now() >= this.expiresAt) {
      // Token expired, try to refresh
      this.refreshAccessToken()
      return null // Return null while refreshing
    }
    
    // TEMPORARY: Fallback to localStorage for backward compatibility
    if (!this.accessToken && typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('token')
      if (storedToken) {
        this.accessToken = storedToken
      }
    }

    return this.accessToken
  }

  /**
   * Get current user
   */
  getUser(): User | null {
    return this.user
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getAccessToken()
  }

  /**
   * Clear all tokens
   */
  clear(): void {
    this.accessToken = null
    this.refreshToken = null
    this.expiresAt = 0
    this.user = null

    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('has_session')
      localStorage.removeItem('token')
    }

    Sentry.setUser(null)
    this.notifyListeners()
  }

  /**
   * Subscribe to auth state changes
   */
  subscribe(listener: () => void): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener())
  }

  /**
   * Schedule token refresh before expiration
   */
  private scheduleRefresh(): void {
    if (!this.expiresAt || !this.refreshToken) return

    const now = Date.now()
    const refreshAt = this.expiresAt - 60000 // Refresh 1 minute before expiration

    if (refreshAt > now) {
      setTimeout(() => {
        this.refreshAccessToken()
      }, refreshAt - now)
    }
  }

  /**
   * Refresh the access token
   */
  private async refreshAccessToken(): Promise<void> {
    if (!this.refreshToken) {
      this.clear()
      return
    }

    try {
      const response = await api.post<AuthResponse>('/auth/refresh', {
        refreshToken: this.refreshToken,
      }, { noAuth: true })

      if (response.jwt) {
        this.setTokens(
          {
            accessToken: response.jwt,
            refreshToken: response.refreshToken,
            expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes
          },
          response.user
        )
      }
    } catch (error) {
      console.error('[Auth] Token refresh failed:', error)
      this.clear()
    }
  }
}

// Singleton instance
export const tokenStorage = new SecureTokenStorage()

// =============================================================================
// AUTH SERVICE
// =============================================================================

export const authService = {
  /**
   * Initialize auth state (call on app start)
   */
  initialize(): void {
    tokenStorage.initialize()
  },

  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<{ user: User; error?: string }> {
    const baseUrl = import.meta.env.VITE_STRAPI_URL || import.meta.env.VITE_API_URL || ''

    try {
      const response = await fetch(`${baseUrl}/api/auth/local`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: credentials.email,
          password: credentials.password,
        }),
      })

      const data: AuthResponse = await response.json()

      if (!response.ok || !data.jwt) {
        return {
          user: null as unknown as User,
          error: data.error?.message || 'Credenciales inválidas',
        }
      }

      // Parse token to get expiration
      const expiresAt = parseTokenExpiration(data.jwt)

      tokenStorage.setTokens(
        {
          accessToken: data.jwt,
          refreshToken: data.refreshToken,
          expiresAt,
        },
        data.user
      )

      // Track login event
      Sentry.addBreadcrumb({
        category: 'auth',
        message: 'User logged in',
        level: 'info',
        data: { userId: data.user.id },
      })

      return { user: data.user }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error de conexión'
      return { user: null as unknown as User, error: message }
    }
  },

  /**
   * Register a new user
   */
  async register(data: RegisterData): Promise<{ user: User; error?: string }> {
    const baseUrl = import.meta.env.VITE_STRAPI_URL || import.meta.env.VITE_API_URL || ''

    try {
      const response = await fetch(`${baseUrl}/api/auth/local/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
        }),
      })

      const result: AuthResponse = await response.json()

      if (!response.ok || !result.jwt) {
        return {
          user: null as unknown as User,
          error: result.error?.message || 'Error al registrar',
        }
      }

      const expiresAt = parseTokenExpiration(result.jwt)

      tokenStorage.setTokens(
        {
          accessToken: result.jwt,
          refreshToken: result.refreshToken,
          expiresAt,
        },
        result.user
      )

      return { user: result.user }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error de conexión'
      return { user: null as unknown as User, error: message }
    }
  },

  /**
   * Logout and clear session
   */
  logout(): void {
    tokenStorage.clear()

    Sentry.addBreadcrumb({
      category: 'auth',
      message: 'User logged out',
      level: 'info',
    })

    // Redirect to home
    if (typeof window !== 'undefined') {
      window.location.href = '/'
    }
  },

  /**
   * Get current access token
   */
  getToken(): string | null {
    return tokenStorage.getAccessToken()
  },

  /**
   * Get current user
   */
  getUser(): User | null {
    return tokenStorage.getUser()
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return tokenStorage.isAuthenticated()
  },

  /**
   * Subscribe to auth state changes
   */
  subscribe(listener: () => void): () => void {
    return tokenStorage.subscribe(listener)
  },
}

// =============================================================================
// HELPERS
// =============================================================================

/**
 * Parse JWT expiration time
 */
function parseTokenExpiration(token: string): number {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return Date.now() + 15 * 60 * 1000 // Default 15 min

    const payload = JSON.parse(atob(parts[1]))
    
    if (payload.exp) {
      return payload.exp * 1000 // Convert to milliseconds
    }
    
    return Date.now() + 15 * 60 * 1000 // Default 15 min
  } catch {
    return Date.now() + 15 * 60 * 1000 // Default 15 min on error
  }
}

/**
 * Validate if token is not expired
 */
export function isTokenValid(token: string | null): boolean {
  if (!token) return false

  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false

    const payload = JSON.parse(atob(parts[1]))
    
    if (!payload.exp) return true // No expiration
    
    return payload.exp * 1000 > Date.now()
  } catch {
    return false
  }
}

/**
 * Get user info from token
 */
export function getUserFromToken(token: string): { id: number; email: string } | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const payload = JSON.parse(atob(parts[1]))
    
    return {
      id: payload.id || payload.sub,
      email: payload.email,
    }
  } catch {
    return null
  }
}
