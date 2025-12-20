import * as Sentry from '@sentry/tanstackstart-react'
import { createRouter } from '@tanstack/react-router'
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'
import * as TanstackQuery from './integrations/tanstack-query/root-provider'

// Import the generated route tree
import { routeTree } from './routeTree.gen'

// Sentry DSN - use environment variable in production
const SENTRY_DSN = import.meta.env.VITE_SENTRY_DSN || 
  'https://96b2ea9b0141dd2e721a7b990336acca@o4510562245541888.ingest.us.sentry.io/4510562249408512'

// Create a new router instance
export const getRouter = () => {
  const rqContext = TanstackQuery.getContext()

  const router = createRouter({
    routeTree,
    context: { ...rqContext },
    defaultPreload: 'intent',
  })

  // Initialize Sentry on client-side only
  if (!router.isServer) {
    Sentry.init({
      dsn: SENTRY_DSN,
      
      // Environment configuration
      environment: import.meta.env.MODE || 'development',
      
      // Enable default PII (IP, request headers)
      sendDefaultPii: true,
      
      // Performance monitoring
      tracesSampleRate: import.meta.env.PROD ? 0.2 : 1.0,
      
      // Session replay for error reproduction
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1.0,
      
      // Only send errors in production, log in development
      enabled: import.meta.env.PROD,
      
      // Debug mode for development
      debug: import.meta.env.DEV,
      
      // Ignore common non-actionable errors
      ignoreErrors: [
        'ResizeObserver loop limit exceeded',
        'ResizeObserver loop completed with undelivered notifications',
        'Non-Error promise rejection captured',
        /^Network Error$/,
        /^Loading chunk \d+ failed/,
      ],
      
      // Filter out development-only breadcrumbs
      beforeBreadcrumb(breadcrumb) {
        if (breadcrumb.category === 'console' && !import.meta.env.PROD) {
          return null
        }
        return breadcrumb
      },
    })
  }

  setupRouterSsrQueryIntegration({ router, queryClient: rqContext.queryClient })

  return router
}
