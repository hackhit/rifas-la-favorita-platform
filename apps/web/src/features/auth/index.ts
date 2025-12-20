/**
 * Auth Feature - Barrel Export
 */

// Loaders
export {
  requireAuth,
  requireAdmin,
  redirectIfAuthenticated,
  getAuthContext,
  type AuthLoaderContext,
  type ProtectedRouteData,
} from './loader'

// Components
export {
  PageLoading,
  InlineLoading,
  ProfileSkeleton,
  TicketsSkeleton,
  CheckoutSkeleton,
  AdminSkeleton,
} from './components/RouteLoading'

// Re-export auth context from lib
export { useAuth, AuthProvider, type User, type AuthResponse } from '@/lib/auth'
