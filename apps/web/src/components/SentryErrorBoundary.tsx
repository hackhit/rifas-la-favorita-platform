'use client';

import React, { useEffect } from 'react';
import * as Sentry from '@sentry/tanstackstart-react';
import { Link } from '@tanstack/react-router';
import { AlertTriangle, RefreshCw, Home, MessageCircle } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Custom Error Boundary with Sentry integration
 * Captures errors and provides a user-friendly fallback UI
 */
class SentryErrorBoundaryClass extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({ errorInfo });
    
    // Report to Sentry with additional context
    Sentry.withScope((scope) => {
      scope.setTag('errorBoundary', 'true');
      scope.setExtra('componentStack', errorInfo.componentStack);
      Sentry.captureException(error);
    });

    // Log in development
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary] Caught error:', error);
      console.error('[ErrorBoundary] Component stack:', errorInfo.componentStack);
    }
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <ErrorFallback 
          error={this.state.error} 
          resetError={this.handleReset} 
        />
      );
    }

    return this.props.children;
  }
}

// Wrap with Sentry's withErrorBoundary HOC
export const SentryErrorBoundary = Sentry.withErrorBoundary(SentryErrorBoundaryClass, {
  showDialog: false, // We use our own UI
});

/**
 * Fallback UI when an error occurs
 */
interface ErrorFallbackProps {
  error: Error | null;
  resetError?: () => void;
}

export function ErrorFallback({ error, resetError }: ErrorFallbackProps) {
  // Report to Sentry on mount
  useEffect(() => {
    if (error) {
      Sentry.captureException(error);
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <div className="max-w-lg w-full text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/10 border border-red-500/30 mb-8 animate-pulse">
          <AlertTriangle className="w-10 h-10 text-red-500" />
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-black uppercase italic text-white mb-4">
          ¡Oops! <span className="text-red-500">Algo salió mal</span>
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-lg mb-8">
          Ha ocurrido un error inesperado. Nuestro equipo ya ha sido notificado.
        </p>

        {/* Error details (development only) */}
        {import.meta.env.DEV && error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-8 text-left overflow-auto max-h-40">
            <p className="text-red-400 font-mono text-sm break-all">
              {error.message}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {resetError && (
            <button
              onClick={resetError}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 text-black font-bold uppercase tracking-widest rounded-xl hover:bg-amber-400 transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
              Intentar de nuevo
            </button>
          )}
          
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-white/10 transition-colors"
          >
            <Home className="w-5 h-5" />
            Ir al inicio
          </Link>

          <a
            href="https://wa.me/584165424374?text=Hola,%20tuve%20un%20error%20en%20la%20página"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-green-500 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Reportar
          </a>
        </div>

        {/* Footer */}
        <p className="text-gray-500 text-sm mt-12">
          Si el problema persiste, contáctanos por WhatsApp.
        </p>
      </div>
    </div>
  );
}

/**
 * Hook to capture errors in route error components
 * Use this in errorComponent of your routes
 */
export function useCaptureRouteError(error: Error | unknown) {
  useEffect(() => {
    if (error instanceof Error) {
      Sentry.captureException(error);
    } else {
      Sentry.captureMessage('Unknown route error', {
        extra: { error },
        level: 'error',
      });
    }
  }, [error]);
}

/**
 * Route error component with Sentry integration
 * Use this as the errorComponent in your route definitions
 */
export function RouteErrorComponent({ error }: { error: Error }) {
  useCaptureRouteError(error);
  
  return <ErrorFallback error={error} />;
}

/**
 * Test button to verify Sentry is working
 * Remove in production!
 */
export function SentryTestButton() {
  if (import.meta.env.PROD) return null;

  return (
    <button
      type="button"
      onClick={() => {
        throw new Error('Sentry Test Error - ' + new Date().toISOString());
      }}
      className="fixed bottom-4 right-4 px-4 py-2 bg-red-600 text-white font-bold text-sm rounded-lg hover:bg-red-500 transition-colors z-50"
    >
      🐛 Test Sentry
    </button>
  );
}
