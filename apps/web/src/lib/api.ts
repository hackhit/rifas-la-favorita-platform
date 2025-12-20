/**
 * =============================================================================
 * UNIFIED API CLIENT
 * =============================================================================
 *
 * Enterprise-grade HTTP client with:
 * - Automatic retries with exponential backoff
 * - Request timeouts
 * - Token injection
 * - Typed responses
 * - Structured error handling
 */

import * as Sentry from '@sentry/tanstackstart-react'

// =============================================================================
// CONFIGURATION
// =============================================================================

const DEFAULT_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || '',
  timeout: 10000, // 10 seconds
  retries: 2,
  retryDelay: 1000, // 1 second base delay
} as const

// =============================================================================
// TYPES
// =============================================================================

export interface ApiRequestOptions {
  /** Custom headers */
  headers?: Record<string, string>
  /** Request timeout in ms */
  timeout?: number
  /** Number of retries on failure */
  retries?: number
  /** Skip authentication header */
  noAuth?: boolean
  /** Abort signal */
  signal?: AbortSignal
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public data?: unknown
  ) {
    super(message)
    this.name = 'ApiError'
  }

  get isUnauthorized(): boolean {
    return this.status === 401
  }

  get isForbidden(): boolean {
    return this.status === 403
  }

  get isNotFound(): boolean {
    return this.status === 404
  }

  get isServerError(): boolean {
    return this.status >= 500
  }
}

// =============================================================================
// HELPERS
// =============================================================================

function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('token')
}

function buildHeaders(options: ApiRequestOptions = {}): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (!options.noAuth) {
    const token = getAuthToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
  }

  return headers
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeout: number
): Promise<Response> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      ...init,
      signal: init.signal || controller.signal,
    })
    return response
  } finally {
    clearTimeout(timeoutId)
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorData: Record<string, unknown> = {}
    let errorMessage = `HTTP Error ${response.status}`

    try {
      errorData = await response.json()
      errorMessage = (errorData.error as { message?: string })?.message || 
                     (errorData.message as string) || 
                     errorMessage
    } catch {
      // Response is not JSON
    }

    throw new ApiError(
      errorMessage,
      response.status,
      (errorData.error as { code?: string })?.code,
      errorData
    )
  }

  // Handle empty responses
  const contentType = response.headers.get('content-type')
  if (!contentType?.includes('application/json')) {
    return {} as T
  }

  return response.json()
}

// =============================================================================
// CORE REQUEST FUNCTION
// =============================================================================

async function request<T>(
  method: string,
  url: string,
  body?: unknown,
  options: ApiRequestOptions = {}
): Promise<T> {
  const fullUrl = `${DEFAULT_CONFIG.baseUrl}/api${url}`
  const timeout = options.timeout || DEFAULT_CONFIG.timeout
  const maxRetries = options.retries ?? DEFAULT_CONFIG.retries
  const headers = buildHeaders(options)

  let lastError: Error | null = null
  let attempt = 0

  while (attempt <= maxRetries) {
    try {
      const response = await fetchWithTimeout(
        fullUrl,
        {
          method,
          headers,
          body: body ? JSON.stringify(body) : undefined,
          signal: options.signal,
        },
        timeout
      )

      return await handleResponse<T>(response)
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))

      // Don't retry on certain errors
      if (error instanceof ApiError) {
        // Don't retry 4xx errors (client errors)
        if (error.status >= 400 && error.status < 500) {
          throw error
        }
      }

      // Don't retry on abort
      if (lastError.name === 'AbortError') {
        throw new ApiError('Request timeout', 408)
      }

      attempt++

      // If we have retries left, wait with exponential backoff
      if (attempt <= maxRetries) {
        const delay = DEFAULT_CONFIG.retryDelay * Math.pow(2, attempt - 1)
        console.warn(`[API] Retry ${attempt}/${maxRetries} after ${delay}ms for ${method} ${url}`)
        await sleep(delay)
      }
    }
  }

  // All retries exhausted
  Sentry.captureException(lastError, {
    tags: { api_method: method, api_url: url },
    extra: { attempts: attempt },
  })

  throw lastError || new ApiError('Request failed', 500)
}

// =============================================================================
// EXPORTED API CLIENT
// =============================================================================

export const api = {
  /**
   * GET request
   * @example
   * const data = await api.get<User[]>('/users')
   * const user = await api.get<User>('/users/1')
   */
  get: <T = unknown>(url: string, options?: ApiRequestOptions): Promise<T> => {
    return request<T>('GET', url, undefined, options)
  },

  /**
   * POST request
   * @example
   * const result = await api.post<CreateResult>('/orders', { items: [...] })
   */
  post: <T = unknown>(url: string, body?: unknown, options?: ApiRequestOptions): Promise<T> => {
    return request<T>('POST', url, body, options)
  },

  /**
   * PUT request
   * @example
   * const updated = await api.put<User>('/users/me', { name: 'John' })
   */
  put: <T = unknown>(url: string, body?: unknown, options?: ApiRequestOptions): Promise<T> => {
    return request<T>('PUT', url, body, options)
  },

  /**
   * PATCH request
   * @example
   * const patched = await api.patch<User>('/users/me', { name: 'John' })
   */
  patch: <T = unknown>(url: string, body?: unknown, options?: ApiRequestOptions): Promise<T> => {
    return request<T>('PATCH', url, body, options)
  },

  /**
   * DELETE request
   * @example
   * await api.delete('/orders/123')
   */
  delete: <T = unknown>(url: string, options?: ApiRequestOptions): Promise<T> => {
    return request<T>('DELETE', url, undefined, options)
  },
}

// =============================================================================
// RE-EXPORT ERROR CLASS
// =============================================================================

export { ApiError as default }

