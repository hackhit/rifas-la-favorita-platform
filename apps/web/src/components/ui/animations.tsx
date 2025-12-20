/**
 * =============================================================================
 * PAGE TRANSITION COMPONENTS
 * =============================================================================
 *
 * Smooth transitions between routes and animated UI elements
 */

'use client'

import { type ReactNode, useEffect, useState } from 'react'

// =============================================================================
// FADE IN COMPONENT
// =============================================================================

interface FadeInProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

/**
 * Fade in animation on mount
 * 
 * @example
 * <FadeIn delay={100}>
 *   <Card />
 * </FadeIn>
 */
export function FadeIn({ children, delay = 0, duration = 300, className = '' }: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`transition-all ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
      }}
    >
      {children}
    </div>
  )
}

// =============================================================================
// STAGGERED CHILDREN
// =============================================================================

interface StaggeredProps {
  children: ReactNode[]
  delay?: number
  stagger?: number
  className?: string
}

/**
 * Staggered animation for list items
 * 
 * @example
 * <Staggered stagger={100}>
 *   {items.map(item => <Card key={item.id} {...item} />)}
 * </Staggered>
 */
export function Staggered({ children, delay = 0, stagger = 50, className = '' }: StaggeredProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <FadeIn key={index} delay={delay + index * stagger}>
          {child}
        </FadeIn>
      ))}
    </div>
  )
}

// =============================================================================
// SKELETON PULSE
// =============================================================================

interface SkeletonProps {
  className?: string
  /** Width in pixels or CSS value */
  width?: string | number
  /** Height in pixels or CSS value */
  height?: string | number
  /** Border radius */
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}

/**
 * Skeleton loading placeholder
 *
 * @example
 * <Skeleton width={200} height={24} rounded="md" />
 * <Skeleton className="w-full h-12" />
 */
export function Skeleton({ className = '', width, height, rounded = 'md' }: SkeletonProps) {
  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    full: 'rounded-full',
  }

  const style: React.CSSProperties = {}
  if (width) style.width = typeof width === 'number' ? `${width}px` : width
  if (height) style.height = typeof height === 'number' ? `${height}px` : height

  return (
    <div
      className={`bg-white/10 animate-pulse ${roundedClasses[rounded]} ${className}`}
      style={style}
    />
  )
}

// =============================================================================
// LOADING BUTTON
// =============================================================================

interface LoadingButtonProps {
  children: ReactNode
  isLoading?: boolean
  disabled?: boolean
  loadingText?: string
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Button with loading state
 *
 * @example
 * <LoadingButton isLoading={isSubmitting} onClick={handleSubmit}>
 *   Submit
 * </LoadingButton>
 */
export function LoadingButton({
  children,
  isLoading = false,
  disabled = false,
  loadingText,
  className = '',
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
}: LoadingButtonProps) {
  const variants = {
    primary: 'bg-amber-500 hover:bg-amber-400 text-black disabled:bg-amber-500/50',
    secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20',
    danger: 'bg-red-600 hover:bg-red-500 text-white disabled:bg-red-600/50',
    ghost: 'bg-transparent hover:bg-white/10 text-white',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        font-bold uppercase tracking-widest rounded-xl
        transition-all
        disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        ${className}
      `}
    >
      {isLoading ? (
        <>
          <svg
            className="w-5 h-5 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {loadingText || 'Cargando...'}
        </>
      ) : (
        children
      )}
    </button>
  )
}

// =============================================================================
// PULSE DOT
// =============================================================================

interface PulseDotProps {
  color?: 'green' | 'amber' | 'red' | 'blue'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/**
 * Animated pulse dot for status indicators
 *
 * @example
 * <PulseDot color="green" /> En vivo
 */
export function PulseDot({ color = 'green', size = 'md', className = '' }: PulseDotProps) {
  const colors = {
    green: 'bg-green-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
  }

  const sizes = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  }

  const pulseSizes = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  }

  return (
    <span className={`relative inline-flex ${className}`}>
      <span className={`${sizes[size]} ${colors[color]} rounded-full`} />
      <span
        className={`absolute inline-flex ${pulseSizes[size]} ${colors[color]} rounded-full opacity-75 animate-ping`}
      />
    </span>
  )
}

// =============================================================================
// COUNTDOWN
// =============================================================================

interface CountdownDisplayProps {
  days: number
  hours: number
  minutes: number
  seconds: number
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Countdown display component
 *
 * @example
 * <CountdownDisplay days={5} hours={12} minutes={30} seconds={45} />
 */
export function CountdownDisplay({
  days,
  hours,
  minutes,
  seconds,
  size = 'md',
}: CountdownDisplayProps) {
  const sizes = {
    sm: { box: 'w-12 h-12', number: 'text-lg', label: 'text-[10px]' },
    md: { box: 'w-16 h-16', number: 'text-2xl', label: 'text-xs' },
    lg: { box: 'w-20 h-20', number: 'text-3xl', label: 'text-sm' },
  }

  const s = sizes[size]

  const units = [
    { value: days, label: 'DÍAS' },
    { value: hours, label: 'HORAS' },
    { value: minutes, label: 'MIN' },
    { value: seconds, label: 'SEG' },
  ]

  return (
    <div className="flex gap-2 md:gap-3">
      {units.map((unit) => (
        <div
          key={unit.label}
          className={`${s.box} bg-black/50 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center border border-white/10`}
        >
          <span className={`${s.number} font-black text-amber-500 tabular-nums`}>
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className={`${s.label} text-gray-400 font-bold uppercase tracking-wider`}>
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}

// =============================================================================
// BADGE
// =============================================================================

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'amber'
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Status badge component
 *
 * @example
 * <Badge variant="success">Activo</Badge>
 */
export function Badge({ children, variant = 'default', size = 'sm', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-white/10 text-white border-white/20',
    success: 'bg-green-500/10 text-green-400 border-green-500/30',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    danger: 'bg-red-500/10 text-red-400 border-red-500/30',
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    amber: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 font-bold uppercase rounded-full border ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  )
}

// =============================================================================
// PROGRESS BAR
// =============================================================================

interface ProgressBarProps {
  value: number
  max?: number
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  color?: 'amber' | 'green' | 'red' | 'blue'
  className?: string
}

/**
 * Progress bar component
 *
 * @example
 * <ProgressBar value={75} showLabel />
 */
export function ProgressBar({
  value,
  max = 100,
  showLabel = false,
  size = 'md',
  color = 'amber',
  className = '',
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  const heights = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  }

  const colors = {
    amber: 'bg-amber-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
  }

  return (
    <div className={className}>
      <div className={`w-full bg-white/10 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${colors[color]} ${heights[size]} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-xs text-gray-400">
          <span>{Math.round(percentage)}%</span>
          <span>
            {value} / {max}
          </span>
        </div>
      )}
    </div>
  )
}
