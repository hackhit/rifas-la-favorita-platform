/**
 * =============================================================================
 * API CLIENT TESTS
 * =============================================================================
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { api, ApiError } from '@/lib/api'

// =============================================================================
// MOCK FETCH
// =============================================================================

const mockFetch = vi.fn()
global.fetch = mockFetch

// =============================================================================
// TEST SETUP
// =============================================================================

beforeEach(() => {
  mockFetch.mockReset()
  // Clear localStorage
  localStorage.clear()
})

afterEach(() => {
  vi.clearAllMocks()
})

// =============================================================================
// BASIC REQUEST TESTS
// =============================================================================

describe('api.get', () => {
  it('should make a GET request', async () => {
    const mockData = { data: { id: 1, name: 'Test' } }
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve(mockData),
    })

    const result = await api.get('/test')
    
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/test'),
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        }),
      })
    )
    expect(result).toEqual(mockData)
  })

  it('should include auth token if present', async () => {
    localStorage.setItem('token', 'test-token')
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({}),
    })

    await api.get('/protected')
    
    expect(mockFetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer test-token',
        }),
      })
    )
  })
})

describe('api.post', () => {
  it('should make a POST request with body', async () => {
    const requestBody = { name: 'Test', email: 'test@example.com' }
    const responseData = { id: 1, ...requestBody }
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve(responseData),
    })

    const result = await api.post('/users', requestBody)
    
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/users'),
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(requestBody),
      })
    )
    expect(result).toEqual(responseData)
  })
})

describe('api.put', () => {
  it('should make a PUT request', async () => {
    const updateData = { name: 'Updated' }
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({ id: 1, ...updateData }),
    })

    await api.put('/users/1', updateData)
    
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/users/1'),
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify(updateData),
      })
    )
  })
})

describe('api.delete', () => {
  it('should make a DELETE request', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({}),
    })

    await api.delete('/users/1')
    
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/users/1'),
      expect.objectContaining({
        method: 'DELETE',
      })
    )
  })
})

// =============================================================================
// ERROR HANDLING TESTS
// =============================================================================

describe('Error Handling', () => {
  it('should throw ApiError on 4xx responses', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({ message: 'Not found' }),
    })

    await expect(api.get('/not-found')).rejects.toThrow(ApiError)
    
    try {
      await api.get('/not-found')
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError)
      expect((error as ApiError).status).toBe(404)
    }
  })

  it('should throw ApiError on 5xx responses', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({ message: 'Internal error' }),
    })

    await expect(api.get('/error')).rejects.toThrow(ApiError)
  })

  it('should parse error message from response', async () => {
    const errorMessage = 'Validation failed'
    
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({ 
        error: { message: errorMessage } 
      }),
    })

    try {
      await api.post('/validate', {})
    } catch (error) {
      expect((error as ApiError).message).toBe(errorMessage)
    }
  })
})

// =============================================================================
// API ERROR CLASS TESTS
// =============================================================================

describe('ApiError', () => {
  it('should have correct properties', () => {
    const error = new ApiError('Test error', 404, 'NOT_FOUND', { extra: 'data' })
    
    expect(error.message).toBe('Test error')
    expect(error.status).toBe(404)
    expect(error.code).toBe('NOT_FOUND')
    expect(error.data).toEqual({ extra: 'data' })
    expect(error.name).toBe('ApiError')
  })

  it('should identify unauthorized errors', () => {
    const error = new ApiError('Unauthorized', 401)
    expect(error.isUnauthorized).toBe(true)
    expect(error.isForbidden).toBe(false)
  })

  it('should identify forbidden errors', () => {
    const error = new ApiError('Forbidden', 403)
    expect(error.isForbidden).toBe(true)
    expect(error.isUnauthorized).toBe(false)
  })

  it('should identify not found errors', () => {
    const error = new ApiError('Not found', 404)
    expect(error.isNotFound).toBe(true)
  })

  it('should identify server errors', () => {
    expect(new ApiError('Error', 500).isServerError).toBe(true)
    expect(new ApiError('Error', 503).isServerError).toBe(true)
    expect(new ApiError('Error', 400).isServerError).toBe(false)
  })
})

// =============================================================================
// RETRY TESTS
// =============================================================================

describe('Retry Logic', () => {
  it('should retry on 5xx errors', async () => {
    // First two calls fail, third succeeds
    mockFetch
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: () => Promise.resolve({ message: 'Server error' }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: () => Promise.resolve({ message: 'Server error' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: () => Promise.resolve({ success: true }),
      })

    const result = await api.get('/retry-test')
    
    expect(mockFetch).toHaveBeenCalledTimes(3)
    expect(result).toEqual({ success: true })
  })

  it('should not retry on 4xx errors', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 400,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({ message: 'Bad request' }),
    })

    await expect(api.get('/bad-request')).rejects.toThrow(ApiError)
    
    // Should only be called once (no retries for 4xx)
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })
})

// =============================================================================
// OPTIONS TESTS
// =============================================================================

describe('Request Options', () => {
  it('should skip auth header when noAuth is true', async () => {
    localStorage.setItem('token', 'test-token')
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({}),
    })

    await api.get('/public', { noAuth: true })
    
    const call = mockFetch.mock.calls[0]
    const headers = call[1].headers
    
    expect(headers.Authorization).toBeUndefined()
  })

  it('should merge custom headers', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => Promise.resolve({}),
    })

    await api.post('/custom', {}, {
      headers: { 'X-Custom-Header': 'test' },
    })
    
    expect(mockFetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({
          'X-Custom-Header': 'test',
        }),
      })
    )
  })
})
