// cspell:ignore tippyjs
'use client';

import Tippy, { TippyProps } from '@tippyjs/react';
import { ReactNode } from 'react';

// Import Tippy CSS
import 'tippy.js/dist/tippy.css';
import 'tippy.js/themes/light.css';
import 'tippy.js/animations/scale.css';
import 'tippy.js/animations/shift-away.css';

// ============================================
// Theme Configurations
// ============================================

export type TooltipTheme = 'dark' | 'light' | 'amber' | 'success' | 'error' | 'info';
export type TooltipPlacement = TippyProps['placement'];

const themeClasses: Record<TooltipTheme, string> = {
  dark: 'bg-gray-900 text-white border-gray-700',
  light: 'bg-white text-gray-900 border-gray-200 shadow-lg',
  amber: 'bg-amber-500 text-black border-amber-600',
  success: 'bg-green-600 text-white border-green-700',
  error: 'bg-red-600 text-white border-red-700',
  info: 'bg-blue-600 text-white border-blue-700',
};

// ============================================
// Main Tooltip Component
// ============================================

export interface TooltipProps {
  /** Content to display in the tooltip */
  content: ReactNode;
  /** Element that triggers the tooltip */
  children: TippyProps['children'];
  /** Tooltip placement */
  placement?: TooltipPlacement;
  /** Visual theme */
  theme?: TooltipTheme;
  /** Show arrow */
  arrow?: boolean;
  /** Animation type */
  animation?: 'scale' | 'shift-away' | 'fade';
  /** Delay before showing (ms) */
  delay?: number | [number, number];
  /** Duration of animation (ms) */
  duration?: number | [number, number];
  /** Interactive tooltip (can hover over it) */
  interactive?: boolean;
  /** Trigger type */
  trigger?: 'mouseenter' | 'click' | 'focus' | 'manual';
  /** Disable tooltip */
  disabled?: boolean;
  /** Max width */
  maxWidth?: number | string;
  /** Additional class for tooltip content */
  className?: string;
  /** Hide on click */
  hideOnClick?: boolean | 'toggle';
  /** Touch behavior */
  touch?: boolean | 'hold';
  /** Offset from trigger */
  offset?: [number, number];
  /** Append to element */
  appendTo?: 'parent' | Element | (() => Element);
  /** Z-index */
  zIndex?: number;
}

/**
 * Tooltip component powered by Tippy.js
 * 
 * @example
 * <Tooltip content="This is a tooltip">
 *   <button>Hover me</button>
 * </Tooltip>
 * 
 * @example
 * <Tooltip 
 *   content={<div className="p-2"><strong>Rich content</strong></div>}
 *   theme="amber"
 *   placement="top"
 *   arrow
 * >
 *   <span>Hover for rich tooltip</span>
 * </Tooltip>
 */
export function Tooltip({
  content,
  children,
  placement = 'top',
  theme = 'dark',
  arrow = true,
  animation = 'scale',
  delay = [200, 0],
  duration = [200, 150],
  interactive = false,
  trigger = 'mouseenter',
  disabled = false,
  maxWidth = 350,
  className = '',
  hideOnClick = true,
  touch = 'hold',
  offset = [0, 10],
  appendTo,
  zIndex = 9999,
}: TooltipProps) {
  if (disabled || !content) {
    return <>{children}</>;
  }

  return (
    <Tippy
      content={
        <div className={`text-sm font-medium ${className}`}>
          {content}
        </div>
      }
      placement={placement}
      arrow={arrow}
      animation={animation}
      delay={delay}
      duration={duration}
      interactive={interactive}
      trigger={trigger}
      maxWidth={maxWidth}
      hideOnClick={hideOnClick}
      touch={touch}
      offset={offset}
      appendTo={appendTo}
      zIndex={zIndex}
      theme={theme === 'dark' ? undefined : theme}
      className={`
        rounded-lg! border! text-sm! font-medium! shadow-xl!
        ${themeClasses[theme]}
      `}
    >
      {children}
    </Tippy>
  );
}

// ============================================
// Preset Tooltip Variants
// ============================================

interface PresetTooltipProps extends Omit<TooltipProps, 'theme'> {}

/**
 * Info tooltip with blue theme
 */
export function InfoTooltip(props: PresetTooltipProps) {
  return <Tooltip {...props} theme="info" />;
}

/**
 * Success tooltip with green theme
 */
export function SuccessTooltip(props: PresetTooltipProps) {
  return <Tooltip {...props} theme="success" />;
}

/**
 * Warning tooltip with amber theme
 */
export function WarningTooltip(props: PresetTooltipProps) {
  return <Tooltip {...props} theme="amber" />;
}

/**
 * Error tooltip with red theme
 */
export function ErrorTooltip(props: PresetTooltipProps) {
  return <Tooltip {...props} theme="error" />;
}

// ============================================
// Popover Component (Click to toggle)
// ============================================

export interface PopoverProps extends Omit<TooltipProps, 'trigger' | 'hideOnClick'> {
  /** Title for the popover */
  title?: ReactNode;
}

/**
 * Popover component (click to toggle, interactive by default)
 * 
 * @example
 * <Popover 
 *   title="Settings"
 *   content={<div>Popover content</div>}
 * >
 *   <button>Click me</button>
 * </Popover>
 */
export function Popover({ title, content, children, ...props }: PopoverProps) {
  return (
    <Tooltip
      {...props}
      trigger="click"
      hideOnClick="toggle"
      interactive
      content={
        <div className="py-2">
          {title && (
            <div className="px-3 pb-2 mb-2 border-b border-white/10 font-bold">
              {title}
            </div>
          )}
          <div className="px-3">{content}</div>
        </div>
      }
    >
      {children}
    </Tooltip>
  );
}

// ============================================
// Confirmation Popover
// ============================================

export interface ConfirmPopoverProps extends Omit<PopoverProps, 'content'> {
  /** Message to display */
  message?: string;
  /** Confirm button text */
  confirmText?: string;
  /** Cancel button text */
  cancelText?: string;
  /** Confirm callback */
  onConfirm: () => void;
  /** Cancel callback */
  onCancel?: () => void;
  /** Confirm button variant */
  variant?: 'danger' | 'warning' | 'success';
}

/**
 * Confirmation popover for dangerous actions
 * 
 * @example
 * <ConfirmPopover
 *   message="¿Estás seguro de eliminar?"
 *   onConfirm={() => handleDelete()}
 *   variant="danger"
 * >
 *   <button>Delete</button>
 * </ConfirmPopover>
 */
export function ConfirmPopover({
  message = '¿Estás seguro?',
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  onConfirm,
  onCancel,
  variant = 'danger',
  children,
  ...props
}: ConfirmPopoverProps) {
  const variantClasses = {
    danger: 'bg-red-600 hover:bg-red-500',
    warning: 'bg-amber-500 hover:bg-amber-400 text-black',
    success: 'bg-green-600 hover:bg-green-500',
  };

  return (
    <Popover
      {...props}
      content={
        <div className="min-w-[200px]">
          <p className="text-white mb-4">{message}</p>
          <div className="flex gap-2">
            <button
              onClick={onConfirm}
              className={`flex-1 px-3 py-2 rounded-lg font-bold text-sm text-white transition-colors ${variantClasses[variant]}`}
            >
              {confirmText}
            </button>
            <button
              onClick={onCancel}
              className="flex-1 px-3 py-2 rounded-lg font-bold text-sm bg-gray-700 hover:bg-gray-600 text-white transition-colors"
            >
              {cancelText}
            </button>
          </div>
        </div>
      }
    >
      {children}
    </Popover>
  );
}

// Re-export Tippy for advanced usage
export { Tippy };
