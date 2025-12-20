/**
 * =============================================================================
 * RIFAS LA FAVORITA - MIDDLEWARE CONFIGURATION
 * =============================================================================
 * 
 * Enterprise-grade middleware for TanStack Start application.
 * Handles authentication, authorization, rate limiting, security headers,
 * request logging, and geo-blocking for the raffle platform.
 * 
 * @author Rifas La Favorita Development Team
 * @version 1.0.0
 * @license UNLICENSED
 * =============================================================================
 */

import { createMiddleware } from '@tanstack/react-start';

// =============================================================================
// TYPE DEFINITIONS
// =============================================================================

interface UserSession {
  id: string;
  email: string;
  role: 'user' | 'admin' | 'superadmin';
  isVerified: boolean;
  createdAt: string;
}

interface MiddlewareContext {
  user: UserSession | null;
  isAuthenticated: boolean;
  requestId: string;
  timestamp: number;
  clientIp: string;
  userAgent: string;
  geo: {
    country: string | null;
    region: string | null;
    city: string | null;
  };
  rateLimitRemaining: number;
}

// =============================================================================
// CONFIGURATION CONSTANTS
// =============================================================================

/**
 * Routes that require authentication
 * Users will be redirected to /login if not authenticated
 */
const PROTECTED_ROUTES = [
  '/perfil',
  '/mis-tickets',
  '/checkout',
] as const;

/**
 * Routes that require admin role
 * Non-admin users will be redirected to home
 */
const ADMIN_ROUTES = [
  '/admin',
] as const;

/**
 * Routes that should redirect authenticated users away
 * (e.g., login page when already logged in)
 */
const AUTH_REDIRECT_ROUTES = [
  '/login',
  '/registro',
] as const;

/**
 * Static asset paths to skip middleware processing
 */
const STATIC_PATHS = [
  '/_build',
  '/assets',
  '/favicon.ico',
  '/robots.txt',
  '/sitemap.xml',
  '/logo',
  '.svg',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.ico',
  '.css',
  '.js',
  '.woff',
  '.woff2',
] as const;

/**
 * API paths that have their own authentication
 */
const API_PATHS = [
  '/api/',
  '/_server/',
] as const;

/**
 * Countries blocked from accessing the platform
 * Empty array means no geo-blocking
 */
const BLOCKED_COUNTRIES: string[] = [];

/**
 * Rate limiting configuration (requests per window)
 */
const RATE_LIMIT = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 100, // requests per window
  maxAuthAttempts: 5, // login attempts per window
} as const;

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Generate a unique request ID for tracing
 */
function generateRequestId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 10);
  return `req_${timestamp}_${random}`;
}

/**
 * Check if a path should skip middleware processing
 */
function shouldSkipMiddleware(pathname: string): boolean {
  // Skip static assets
  if (STATIC_PATHS.some(path => pathname.includes(path))) {
    return true;
  }
  
  // Skip API routes (they have their own auth)
  if (API_PATHS.some(path => pathname.startsWith(path))) {
    return true;
  }
  
  return false;
}

/**
 * Check if a route requires authentication
 */
function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  );
}

/**
 * Check if a route requires admin access
 */
function isAdminRoute(pathname: string): boolean {
  return ADMIN_ROUTES.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  );
}

/**
 * Check if route should redirect authenticated users
 */
function isAuthRedirectRoute(pathname: string): boolean {
  return AUTH_REDIRECT_ROUTES.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  );
}

/**
 * Parse JWT token without external libraries
 * Note: This only decodes, does NOT verify signature
 */
function parseJwtPayload(token: string): Record<string, any> | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = parts[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

/**
 * Extract client IP from request headers
 */
function getClientIp(request: Request): string {
  // Cloudflare
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp;
  
  // Standard proxy headers
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp;
  
  return 'unknown';
}

/**
 * Extract geo information from Cloudflare headers
 */
function getGeoInfo(request: Request): MiddlewareContext['geo'] {
  return {
    country: request.headers.get('cf-ipcountry'),
    region: request.headers.get('cf-region'),
    city: request.headers.get('cf-ipcity'),
  };
}

/**
 * Build security headers for response
 */
function getSecurityHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self)',
  };

  // Only add CSP in production (avoid conflicts with Vite dev server)
  if (process.env.NODE_ENV === 'production') {
    headers['Content-Security-Policy'] = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https: blob:",
      "connect-src 'self' https://*.supabase.co https://www.google-analytics.com https://api.instagram.com",
      "frame-src 'self' https://www.google.com https://maps.google.com",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ');
  }

  return headers;
}

// =============================================================================
// LOGGING MIDDLEWARE
// =============================================================================

/**
 * Request logging middleware
 * Logs all incoming requests with relevant metadata
 */
export const loggingMiddleware = createMiddleware().server(async ({ next, context }) => {
  const startTime = performance.now();
  const requestId = generateRequestId();
  
  // Execute the next middleware/handler
  const result = await next({
    context: {
      ...(typeof context === 'object' && context !== null ? context : {}),
      requestId,
      timestamp: Date.now(),
    },
  });
  
  // Calculate response time
  const duration = Math.round(performance.now() - startTime);
  
  // Log in development
  if (process.env.NODE_ENV === 'development') {
    console.log(`[${requestId}] Request completed in ${duration}ms`);
  }
  
  return result;
});

// =============================================================================
// SECURITY MIDDLEWARE
// =============================================================================

/**
 * Security headers and geo-blocking middleware
 */
export const securityMiddleware = createMiddleware().server(async ({ next, request }) => {
  const url = new URL(request.url);
  const pathname = url.pathname;
  
  // Skip for static assets
  if (shouldSkipMiddleware(pathname)) {
    return next();
  }
  
  // Geo-blocking check
  const geo = getGeoInfo(request);
  if (geo.country && BLOCKED_COUNTRIES.includes(geo.country)) {
    return new Response('Access Denied', {
      status: 403,
      headers: {
        'Content-Type': 'text/plain',
        ...getSecurityHeaders(),
      },
    });
  }
  
  // Continue with security headers attached to context
  return next({
    context: {
      clientIp: getClientIp(request),
      userAgent: request.headers.get('user-agent') || 'unknown',
      geo,
    },
  });
});

// =============================================================================
// AUTHENTICATION MIDDLEWARE
// =============================================================================

/**
 * Authentication and authorization middleware
 * Handles token validation, session management, and route protection
 */
export const authMiddleware = createMiddleware().server(async ({ next, request }) => {
  const url = new URL(request.url);
  const pathname = url.pathname;
  
  // Skip for static assets and API routes
  if (shouldSkipMiddleware(pathname)) {
    return next();
  }
  
  // Extract auth token from cookies or Authorization header
  const cookies = request.headers.get('cookie') || '';
  const authHeader = request.headers.get('authorization');
  
  let token: string | null = null;
  
  // Try Authorization header first (Bearer token)
  if (authHeader?.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  } else {
    // Try to extract from cookies
    const tokenMatch = cookies.match(/(?:^|;\s*)token=([^;]*)/);
    if (tokenMatch) {
      token = tokenMatch[1];
    }
  }
  
  // Parse user session from token
  let user: UserSession | null = null;
  let isAuthenticated = false;
  
  if (token) {
    const payload = parseJwtPayload(token);
    if (payload && payload.exp && payload.exp * 1000 > Date.now()) {
      user = {
        id: payload.id || payload.sub || '',
        email: payload.email || '',
        role: payload.role?.type || payload.role || 'user',
        isVerified: payload.verified || payload.email_verified || false,
        createdAt: payload.iat ? new Date(payload.iat * 1000).toISOString() : '',
      };
      isAuthenticated = true;
    }
  }
  
  // Route protection: Check if user can access the route
  
  // 1. Admin routes require admin role
  if (isAdminRoute(pathname)) {
    if (!isAuthenticated) {
      return Response.redirect(new URL('/login?redirect=' + encodeURIComponent(pathname), request.url));
    }
    if (user?.role !== 'admin' && user?.role !== 'superadmin') {
      return Response.redirect(new URL('/?error=unauthorized', request.url));
    }
  }
  
  // 2. Protected routes require authentication
  if (isProtectedRoute(pathname)) {
    if (!isAuthenticated) {
      return Response.redirect(new URL('/login?redirect=' + encodeURIComponent(pathname), request.url));
    }
  }
  
  // 3. Auth pages should redirect authenticated users
  if (isAuthRedirectRoute(pathname) && isAuthenticated) {
    const redirectTo = url.searchParams.get('redirect') || '/';
    return Response.redirect(new URL(redirectTo, request.url));
  }
  
  // Pass user context to the application
  return next({
    context: {
      user,
      isAuthenticated,
    },
  });
});

// =============================================================================
// RATE LIMITING MIDDLEWARE (In-Memory - for Edge/Cloudflare Workers)
// =============================================================================

// Note: This is a simple in-memory rate limiter. For production at scale,
// use Cloudflare Rate Limiting, Redis, or KV storage.
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

/**
 * Clean up expired rate limit entries periodically
 */
function cleanupRateLimitStore(): void {
  const now = Date.now();
  for (const [key, value] of rateLimitStore.entries()) {
    if (value.resetTime < now) {
      rateLimitStore.delete(key);
    }
  }
}

// Cleanup every minute
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupRateLimitStore, 60 * 1000);
}

/**
 * Rate limiting middleware
 * Protects against brute force and DoS attacks
 */
export const rateLimitMiddleware = createMiddleware().server(async ({ next, request }) => {
  const url = new URL(request.url);
  const pathname = url.pathname;
  
  // Skip for static assets
  if (shouldSkipMiddleware(pathname)) {
    return next();
  }
  
  const clientIp = getClientIp(request);
  const now = Date.now();
  
  // Determine rate limit based on route type
  const isAuthRoute = pathname === '/login' || pathname === '/registro';
  const maxRequests = isAuthRoute ? RATE_LIMIT.maxAuthAttempts : RATE_LIMIT.maxRequests;
  const key = `${clientIp}:${isAuthRoute ? 'auth' : 'general'}`;
  
  // Get or create rate limit entry
  let entry = rateLimitStore.get(key);
  
  if (!entry || entry.resetTime < now) {
    entry = {
      count: 0,
      resetTime: now + RATE_LIMIT.windowMs,
    };
  }
  
  entry.count++;
  rateLimitStore.set(key, entry);
  
  // Check if rate limit exceeded
  if (entry.count > maxRequests) {
    const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
    
    return new Response(
      JSON.stringify({
        error: 'Too Many Requests',
        message: 'Has excedido el límite de solicitudes. Por favor, espera un momento.',
        retryAfter,
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(retryAfter),
          'X-RateLimit-Limit': String(maxRequests),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(entry.resetTime),
        },
      }
    );
  }
  
  // Add rate limit headers and continue
  return next({
    context: {
      rateLimitRemaining: maxRequests - entry.count,
      rateLimitReset: entry.resetTime,
    },
  });
});

// =============================================================================
// MAIN MIDDLEWARE EXPORT
// =============================================================================

/**
 * Combined middleware chain for the application
 * Order matters: logging -> security -> rate limit -> auth
 */
export const middleware = createMiddleware()
  .server(async ({ next, request }) => {
    const startTime = performance.now();
    const requestId = generateRequestId();
    const url = new URL(request.url);
    const pathname = url.pathname;
    
    // Skip middleware for static assets and API routes
    if (shouldSkipMiddleware(pathname)) {
      return next();
    }
    
    // Extract request metadata
    const clientIp = getClientIp(request);
    const userAgent = request.headers.get('user-agent') || 'unknown';
    const geo = getGeoInfo(request);
    
    // Log incoming request (development only)
    if (process.env.NODE_ENV === 'development') {
      console.log(`[${requestId}] ${request.method} ${pathname} from ${clientIp}`);
    }
    
    // Geo-blocking check
    if (geo.country && BLOCKED_COUNTRIES.includes(geo.country)) {
      console.warn(`[${requestId}] Blocked request from ${geo.country}`);
      return new Response('Access Denied', { status: 403 });
    }
    
    // Rate limiting check
    const now = Date.now();
    const isAuthRoute = pathname === '/login' || pathname === '/registro';
    const maxRequests = isAuthRoute ? RATE_LIMIT.maxAuthAttempts : RATE_LIMIT.maxRequests;
    const rateLimitKey = `${clientIp}:${isAuthRoute ? 'auth' : 'general'}`;
    
    let rateLimitEntry = rateLimitStore.get(rateLimitKey);
    if (!rateLimitEntry || rateLimitEntry.resetTime < now) {
      rateLimitEntry = { count: 0, resetTime: now + RATE_LIMIT.windowMs };
    }
    rateLimitEntry.count++;
    rateLimitStore.set(rateLimitKey, rateLimitEntry);
    
    if (rateLimitEntry.count > maxRequests) {
      const retryAfter = Math.ceil((rateLimitEntry.resetTime - now) / 1000);
      return new Response(
        JSON.stringify({
          error: 'Too Many Requests',
          message: 'Has excedido el límite de solicitudes.',
          retryAfter,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(retryAfter),
          },
        }
      );
    }
    
    // Authentication check
    const cookies = request.headers.get('cookie') || '';
    const authHeader = request.headers.get('authorization');
    
    let token: string | null = null;
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      const tokenMatch = cookies.match(/(?:^|;\s*)token=([^;]*)/);
      if (tokenMatch) token = tokenMatch[1];
    }
    
    let user: UserSession | null = null;
    let isAuthenticated = false;
    
    if (token) {
      const payload = parseJwtPayload(token);
      if (payload && payload.exp && payload.exp * 1000 > Date.now()) {
        user = {
          id: payload.id || payload.sub || '',
          email: payload.email || '',
          role: payload.role?.type || payload.role || 'user',
          isVerified: payload.verified || payload.email_verified || false,
          createdAt: payload.iat ? new Date(payload.iat * 1000).toISOString() : '',
        };
        isAuthenticated = true;
      }
    }
    
    // Route protection checks
    if (isAdminRoute(pathname)) {
      if (!isAuthenticated) {
        return Response.redirect(new URL('/login?redirect=' + encodeURIComponent(pathname), request.url));
      }
      if (user?.role !== 'admin' && user?.role !== 'superadmin') {
        return Response.redirect(new URL('/?error=unauthorized', request.url));
      }
    }
    
    if (isProtectedRoute(pathname) && !isAuthenticated) {
      return Response.redirect(new URL('/login?redirect=' + encodeURIComponent(pathname), request.url));
    }
    
    if (isAuthRedirectRoute(pathname) && isAuthenticated) {
      const redirectTo = url.searchParams.get('redirect') || '/';
      return Response.redirect(new URL(redirectTo, request.url));
    }
    
    // Execute the request handler
    const result = await next({
      context: {
        requestId,
        timestamp: now,
        clientIp,
        userAgent,
        geo,
        user,
        isAuthenticated,
        rateLimitRemaining: maxRequests - rateLimitEntry.count,
      } satisfies MiddlewareContext,
    });
    
    // Apply security headers
    // Apply security headers
    if (result instanceof Response) {
      const securityHeaders = getSecurityHeaders();
      try {
        Object.entries(securityHeaders).forEach(([key, value]) => {
          result.headers.set(key, value);
        });
      } catch (error) {
        // Fallback for immutable headers: create a new response
        const newHeaders = new Headers(result.headers);
        Object.entries(securityHeaders).forEach(([key, value]) => {
          newHeaders.set(key, value);
        });
        
        return new Response(result.body, {
          status: result.status,
          statusText: result.statusText,
          headers: newHeaders,
        });
      }
    }

    // Log completion (development only)
    if (process.env.NODE_ENV === 'development') {
      const duration = Math.round(performance.now() - startTime);
      console.log(`[${requestId}] Completed in ${duration}ms`);
    }
    
    return result;
  });

// =============================================================================
// DEFAULT EXPORT
// =============================================================================

export default middleware;
