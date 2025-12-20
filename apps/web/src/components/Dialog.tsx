/**
 * =============================================================================
 * CONFIRM DIALOG
 * =============================================================================
 *
 * Accessible modal dialog for confirmations
 */

'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { AlertTriangle, CheckCircle, XCircle, Info, X } from 'lucide-react'

// =============================================================================
// TYPES
// =============================================================================

type DialogType = 'confirm' | 'alert' | 'success' | 'error' | 'info'

interface DialogConfig {
  type: DialogType
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm?: () => void | Promise<void>
  onCancel?: () => void
}

interface DialogContextType {
  showDialog: (config: DialogConfig) => Promise<boolean>
  confirm: (title: string, message: string) => Promise<boolean>
  alert: (title: string, message: string) => Promise<void>
  success: (title: string, message: string) => Promise<void>
  error: (title: string, message: string) => Promise<void>
}

// =============================================================================
// CONTEXT
// =============================================================================

const DialogContext = createContext<DialogContextType | null>(null)

/**
 * Hook to show confirmation dialogs
 *
 * @example
 * const dialog = useDialog()
 *
 * const handleDelete = async () => {
 *   const confirmed = await dialog.confirm(
 *     '¿Eliminar ticket?',
 *     'Esta acción no se puede deshacer.'
 *   )
 *   if (confirmed) {
 *     // Delete ticket
 *   }
 * }
 */
export function useDialog() {
  const context = useContext(DialogContext)
  if (!context) {
    throw new Error('useDialog must be used within a DialogProvider')
  }
  return context
}

// =============================================================================
// PROVIDER
// =============================================================================

export function DialogProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<DialogConfig | null>(null)
  const [resolver, setResolver] = useState<((value: boolean) => void) | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const showDialog = useCallback((config: DialogConfig): Promise<boolean> => {
    return new Promise((resolve) => {
      setDialog(config)
      setResolver(() => resolve)
    })
  }, [])

  const handleConfirm = async () => {
    if (dialog?.onConfirm) {
      setIsLoading(true)
      try {
        await dialog.onConfirm()
      } finally {
        setIsLoading(false)
      }
    }
    resolver?.(true)
    setDialog(null)
    setResolver(null)
  }

  const handleCancel = () => {
    dialog?.onCancel?.()
    resolver?.(false)
    setDialog(null)
    setResolver(null)
  }

  const confirm = useCallback(
    (title: string, message: string) => showDialog({ type: 'confirm', title, message }),
    [showDialog]
  )

  const alert = useCallback(
    (title: string, message: string) =>
      showDialog({ type: 'alert', title, message }).then(() => {}),
    [showDialog]
  )

  const success = useCallback(
    (title: string, message: string) =>
      showDialog({ type: 'success', title, message }).then(() => {}),
    [showDialog]
  )

  const error = useCallback(
    (title: string, message: string) =>
      showDialog({ type: 'error', title, message }).then(() => {}),
    [showDialog]
  )

  return (
    <DialogContext.Provider value={{ showDialog, confirm, alert, success, error }}>
      {children}

      {/* Dialog Modal */}
      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={handleCancel}
          />

          {/* Dialog */}
          <div
            className="relative bg-[#0a0a0c] rounded-2xl border border-white/10 shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
          >
            {/* Close button */}
            <button
              onClick={handleCancel}
              className="absolute right-4 top-4 text-gray-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="p-6">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <DialogIcon type={dialog.type} />
              </div>

              {/* Title */}
              <h2
                id="dialog-title"
                className="text-xl font-bold text-white text-center mb-2"
              >
                {dialog.title}
              </h2>

              {/* Message */}
              <p className="text-gray-400 text-center">{dialog.message}</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 p-4 border-t border-white/10">
              {dialog.type === 'confirm' && (
                <button
                  onClick={handleCancel}
                  disabled={isLoading}
                  className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors disabled:opacity-50"
                >
                  {dialog.cancelLabel || 'Cancelar'}
                </button>
              )}
              <button
                onClick={handleConfirm}
                disabled={isLoading}
                className={`flex-1 py-3 font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2 ${
                  dialog.type === 'error'
                    ? 'bg-red-600 hover:bg-red-500 text-white'
                    : 'bg-amber-500 hover:bg-amber-400 text-black'
                }`}
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                    Procesando...
                  </>
                ) : (
                  dialog.confirmLabel || 'Aceptar'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </DialogContext.Provider>
  )
}

// =============================================================================
// ICON COMPONENT
// =============================================================================

function DialogIcon({ type }: { type: DialogType }) {
  const iconClasses = 'w-12 h-12'

  switch (type) {
    case 'confirm':
      return (
        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
          <AlertTriangle className={`${iconClasses} text-amber-500`} />
        </div>
      )
    case 'success':
      return (
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
          <CheckCircle className={`${iconClasses} text-green-500`} />
        </div>
      )
    case 'error':
      return (
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
          <XCircle className={`${iconClasses} text-red-500`} />
        </div>
      )
    case 'info':
    case 'alert':
    default:
      return (
        <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
          <Info className={`${iconClasses} text-blue-500`} />
        </div>
      )
  }
}
