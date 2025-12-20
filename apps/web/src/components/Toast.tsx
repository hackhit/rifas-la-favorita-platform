'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

// Toast Types
export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => string;
  removeToast: (id: string) => void;
  success: (title: string, message?: string) => string;
  error: (title: string, message?: string) => string;
  warning: (title: string, message?: string) => string;
  info: (title: string, message?: string) => string;
}

const ToastContext = createContext<ToastContextType | null>(null);

// Hook to use toast
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

// Toast Provider
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: Toast = { ...toast, id };
    
    setToasts((prev) => [...prev, newToast]);

    // Auto remove after duration
    const duration = toast.duration ?? 5000;
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }

    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const success = useCallback((title: string, message?: string) => {
    return addToast({ type: 'success', title, message });
  }, [addToast]);

  const error = useCallback((title: string, message?: string) => {
    return addToast({ type: 'error', title, message, duration: 8000 });
  }, [addToast]);

  const warning = useCallback((title: string, message?: string) => {
    return addToast({ type: 'warning', title, message });
  }, [addToast]);

  const info = useCallback((title: string, message?: string) => {
    return addToast({ type: 'info', title, message });
  }, [addToast]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, success, error, warning, info }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
}

// Toast Container
function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: string) => void }) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-100 flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

// Individual Toast
function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const icons = {
    success: <CheckCircle className="w-6 h-6 text-green-500" />,
    error: <XCircle className="w-6 h-6 text-red-500" />,
    warning: <AlertTriangle className="w-6 h-6 text-amber-500" />,
    info: <Info className="w-6 h-6 text-blue-500" />,
  };

  const backgrounds = {
    success: 'bg-green-500/10 border-green-500/30',
    error: 'bg-red-500/10 border-red-500/30',
    warning: 'bg-amber-500/10 border-amber-500/30',
    info: 'bg-blue-500/10 border-blue-500/30',
  };

  return (
    <div
      className={`
        pointer-events-auto w-[380px] max-w-[calc(100vw-2rem)] p-4 rounded-xl border backdrop-blur-xl shadow-2xl
        animate-in slide-in-from-right-4 duration-300
        ${backgrounds[toast.type]}
      `}
      role="alert"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="shrink-0">{icons[toast.type]}</div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-bold text-sm">{toast.title}</h4>
          {toast.message && (
            <p className="text-gray-400 text-sm mt-1">{toast.message}</p>
          )}
          {toast.action && (
            <button
              onClick={toast.action.onClick}
              className="mt-2 text-sm font-bold text-amber-500 hover:text-amber-400 transition-colors"
            >
              {toast.action.label}
            </button>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="shrink-0 text-gray-500 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// Demo component to test toasts
export function ToastDemo() {
  const toast = useToast();

  if (import.meta.env.PROD) return null;

  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-2">
      <button
        onClick={() => toast.success('¡Pago recibido!', 'Tu ticket ha sido confirmado.')}
        className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg"
      >
        Toast Success
      </button>
      <button
        onClick={() => toast.error('Error de pago', 'Intenta de nuevo más tarde.')}
        className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg"
      >
        Toast Error
      </button>
      <button
        onClick={() => toast.warning('Atención', 'Quedan pocos números disponibles.')}
        className="px-3 py-1 bg-amber-600 text-white text-xs rounded-lg"
      >
        Toast Warning
      </button>
      <button
        onClick={() => toast.info('Información', 'El sorteo es el 20 de Diciembre.')}
        className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg"
      >
        Toast Info
      </button>
    </div>
  );
}
