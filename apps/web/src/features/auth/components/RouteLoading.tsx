/**
 * =============================================================================
 * ROUTE LOADING COMPONENTS
 * =============================================================================
 *
 * Pending UI components for route transitions.
 * Use these as `pendingComponent` in route definitions.
 */

import { Loader2 } from 'lucide-react'

// =============================================================================
// FULL PAGE LOADING
// =============================================================================

/**
 * Full page loading spinner
 * Use for main route transitions
 */
export function PageLoading() {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-amber-500/20 rounded-full" />
          <div className="absolute inset-0 w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-gray-400 text-sm font-medium animate-pulse">
          Cargando...
        </p>
      </div>
    </div>
  )
}

/**
 * Compact loading spinner for inline use
 */
export function InlineLoading({ text = 'Cargando...' }: { text?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-8">
      <Loader2 className="w-5 h-5 text-amber-500 animate-spin" />
      <span className="text-gray-400 text-sm">{text}</span>
    </div>
  )
}

// =============================================================================
// SKELETON LOADERS
// =============================================================================

/**
 * Profile page skeleton
 */
export function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-6">
        <div className="bg-[#0a0a0c] rounded-2xl p-8 shadow-xl animate-pulse">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 bg-white/10 rounded-full" />
            <div className="flex-1">
              <div className="h-6 bg-white/10 rounded w-1/3 mb-2" />
              <div className="h-4 bg-white/10 rounded w-1/2" />
            </div>
          </div>

          {/* Form fields */}
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i}>
                <div className="h-4 bg-white/10 rounded w-24 mb-2" />
                <div className="h-12 bg-white/10 rounded" />
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="h-12 bg-white/10 rounded mt-8" />
        </div>
      </div>
    </div>
  )
}

/**
 * Tickets list skeleton
 */
export function TicketsSkeleton() {
  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8 animate-pulse">
          <div className="h-8 bg-white/10 rounded w-48 mb-2" />
          <div className="h-4 bg-white/10 rounded w-64" />
        </div>

        {/* Ticket cards */}
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-[#0a0a0c] rounded-xl p-6 border border-white/5 animate-pulse"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/10 rounded-lg" />
                <div className="flex-1">
                  <div className="h-5 bg-white/10 rounded w-1/3 mb-2" />
                  <div className="h-4 bg-white/10 rounded w-1/4" />
                </div>
                <div className="w-24 h-10 bg-white/10 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Checkout page skeleton
 */
export function CheckoutSkeleton() {
  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="h-8 bg-white/10 rounded w-48 mb-8 animate-pulse" />

        <div className="grid md:grid-cols-2 gap-8">
          {/* Order summary */}
          <div className="bg-[#0a0a0c] rounded-2xl p-6 animate-pulse">
            <div className="h-6 bg-white/10 rounded w-40 mb-6" />
            <div className="flex gap-4 mb-6">
              <div className="w-24 h-24 bg-white/10 rounded-lg" />
              <div className="flex-1">
                <div className="h-5 bg-white/10 rounded w-3/4 mb-2" />
                <div className="h-4 bg-white/10 rounded w-1/2" />
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-white/10">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between">
                  <div className="h-4 bg-white/10 rounded w-20" />
                  <div className="h-4 bg-white/10 rounded w-16" />
                </div>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="bg-[#0a0a0c] rounded-2xl p-6 animate-pulse">
            <div className="h-6 bg-white/10 rounded w-32 mb-6" />
            <div className="h-12 bg-amber-500/20 rounded-lg mb-4" />
            <div className="h-12 bg-white/10 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Admin dashboard skeleton
 */
export function AdminSkeleton() {
  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-10 bg-white/10 rounded w-64 mb-8 animate-pulse" />

        {/* Stats grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-[#0a0a0c] rounded-xl p-6 animate-pulse"
            >
              <div className="h-4 bg-white/10 rounded w-20 mb-2" />
              <div className="h-8 bg-white/10 rounded w-24" />
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-[#0a0a0c] rounded-xl p-6 animate-pulse">
          <div className="h-6 bg-white/10 rounded w-32 mb-6" />
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 bg-white/10 rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
