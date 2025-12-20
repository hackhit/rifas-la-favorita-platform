// Sentry Server-Side Instrumentation
// This file is imported before the server starts to initialize Sentry
import * as Sentry from '@sentry/tanstackstart-react';

const SENTRY_DSN = process.env.VITE_SENTRY_DSN || 
  'https://96b2ea9b0141dd2e721a7b990336acca@o4510562245541888.ingest.us.sentry.io/4510562249408512';

Sentry.init({
  dsn: SENTRY_DSN,
  
  // Environment configuration
  environment: process.env.NODE_ENV || 'development',
  
  // Enable default PII (IP, request headers)
  sendDefaultPii: true,
  
  // Performance monitoring - lower in production to reduce costs
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
  
  // Only send errors in production
  enabled: process.env.NODE_ENV === 'production',
  
  // Debug mode for development
  debug: process.env.NODE_ENV !== 'production',
  
  // Server-specific settings
  maxBreadcrumbs: 50,
  
  // Attach stack traces to messages
  attachStacktrace: true,
  
  // Ignore common non-actionable errors
  ignoreErrors: [
    'ECONNRESET',
    'ETIMEDOUT',
    'ECONNREFUSED',
    /socket hang up/i,
  ],
  
  // Before sending event - filter or modify
  beforeSend(event, hint) {
    // Don't send events in development
    if (process.env.NODE_ENV !== 'production') {
      console.log('[Sentry] Would send event:', event.message || event.exception?.values?.[0]?.value);
      return null;
    }
    
    // Remove sensitive data
    if (event.request) {
      delete event.request.cookies;
      if (event.request.headers) {
        delete event.request.headers['authorization'];
        delete event.request.headers['cookie'];
      }
    }
    
    return event;
  },
});

console.log(`[Sentry] Server instrumentation initialized (${process.env.NODE_ENV || 'development'})`);
