/**
 * =============================================================================
 * EMPTY STATE COMPONENT
 * =============================================================================
 *
 * Consistent empty state displays across the application
 */

import { type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { 
  ShoppingBag, 
  Ticket, 
  Search, 
  InboxIcon, 
  AlertCircle,
  type LucideIcon 
} from 'lucide-react'

// =============================================================================
// TYPES
// =============================================================================

interface EmptyStateProps {
  /** Preset type or custom icon */
  type?: 'no-results' | 'no-tickets' | 'no-orders' | 'empty-cart' | 'error' | 'custom'
  /** Custom icon (only used when type is 'custom') */
  icon?: LucideIcon
  /** Title text */
  title: string
  /** Description text */
  description?: string
  /** CTA button */
  action?: {
    label: string
    to?: string
    onClick?: () => void
  }
  /** Additional content */
  children?: ReactNode
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
  /** Custom class */
  className?: string
}

// =============================================================================
// COMPONENT
// =============================================================================

/**
 * Empty state display for lists and search results
 *
 * @example
 * <EmptyState
 *   type="no-tickets"
 *   title="Aún no tienes tickets"
 *   description="Compra tu primer ticket para participar"
 *   action={{ label: "Ver Sorteos", to: "/sorteos" }}
 * />
 */
export function EmptyState({
  type = 'no-results',
  icon: CustomIcon,
  title,
  description,
  action,
  children,
  size = 'md',
  className = '',
}: EmptyStateProps) {
  // Icon mapping
  const icons: Record<string, LucideIcon> = {
    'no-results': Search,
    'no-tickets': Ticket,
    'no-orders': ShoppingBag,
    'empty-cart': ShoppingBag,
    error: AlertCircle,
    custom: CustomIcon || InboxIcon,
  }

  const Icon = type === 'custom' ? CustomIcon || InboxIcon : icons[type]

  // Size variants
  const sizes = {
    sm: {
      container: 'py-8',
      icon: 'w-12 h-12',
      iconWrapper: 'w-16 h-16',
      title: 'text-lg',
      description: 'text-sm',
      button: 'px-4 py-2 text-sm',
    },
    md: {
      container: 'py-12',
      icon: 'w-10 h-10',
      iconWrapper: 'w-20 h-20',
      title: 'text-xl',
      description: 'text-base',
      button: 'px-6 py-3 text-base',
    },
    lg: {
      container: 'py-16',
      icon: 'w-12 h-12',
      iconWrapper: 'w-24 h-24',
      title: 'text-2xl',
      description: 'text-lg',
      button: 'px-8 py-4 text-lg',
    },
  }

  const s = sizes[size]

  // Icon colors based on type
  const iconColors: Record<string, string> = {
    'no-results': 'text-amber-500 bg-amber-500/10 border-amber-500/30',
    'no-tickets': 'text-amber-500 bg-amber-500/10 border-amber-500/30',
    'no-orders': 'text-blue-500 bg-blue-500/10 border-blue-500/30',
    'empty-cart': 'text-gray-400 bg-white/5 border-white/10',
    error: 'text-red-500 bg-red-500/10 border-red-500/30',
    custom: 'text-amber-500 bg-amber-500/10 border-amber-500/30',
  }

  return (
    <div className={`flex flex-col items-center justify-center text-center ${s.container} ${className}`}>
      {/* Icon */}
      <div
        className={`${s.iconWrapper} rounded-full border flex items-center justify-center mb-6 ${iconColors[type]}`}
      >
        <Icon className={s.icon} />
      </div>

      {/* Title */}
      <h3 className={`${s.title} font-bold text-white mb-2`}>{title}</h3>

      {/* Description */}
      {description && (
        <p className={`${s.description} text-gray-400 max-w-md mb-6`}>{description}</p>
      )}

      {/* Custom children */}
      {children}

      {/* Action button */}
      {action && (
        action.to ? (
          <Link
            to={action.to}
            className={`${s.button} bg-amber-500 text-black font-bold uppercase tracking-widest rounded-xl hover:bg-amber-400 transition-colors`}
          >
            {action.label}
          </Link>
        ) : (
          <button
            onClick={action.onClick}
            className={`${s.button} bg-amber-500 text-black font-bold uppercase tracking-widest rounded-xl hover:bg-amber-400 transition-colors`}
          >
            {action.label}
          </button>
        )
      )}
    </div>
  )
}

// =============================================================================
// PRESET VARIANTS
// =============================================================================

interface PresetEmptyStateProps {
  action?: EmptyStateProps['action']
  className?: string
}

/**
 * Empty state for no search results
 */
export function NoResultsState({ action, className }: PresetEmptyStateProps) {
  return (
    <EmptyState
      type="no-results"
      title="No se encontraron resultados"
      description="Intenta con otros términos de búsqueda o filtros"
      action={action}
      className={className}
    />
  )
}

/**
 * Empty state for no tickets
 */
export function NoTicketsState({ className }: PresetEmptyStateProps) {
  return (
    <EmptyState
      type="no-tickets"
      title="Aún no tienes tickets"
      description="Explora nuestros sorteos activos y compra tu primer ticket para participar en increíbles premios."
      action={{ label: 'Ver Sorteos', to: '/sorteos' }}
      className={className}
    />
  )
}

/**
 * Empty state for no orders
 */
export function NoOrdersState({ className }: PresetEmptyStateProps) {
  return (
    <EmptyState
      type="no-orders"
      title="Sin órdenes"
      description="Aún no has realizado ninguna compra. ¡Participa en nuestros sorteos!"
      action={{ label: 'Ver Sorteos', to: '/sorteos' }}
      className={className}
    />
  )
}

/**
 * Error state
 */
export function ErrorState({ 
  action,
  title = 'Algo salió mal',
  description = 'Ocurrió un error inesperado. Por favor, intenta de nuevo.',
  className,
}: PresetEmptyStateProps & { title?: string; description?: string }) {
  return (
    <EmptyState
      type="error"
      title={title}
      description={description}
      action={action || { label: 'Reintentar', onClick: () => window.location.reload() }}
      className={className}
    />
  )
}
