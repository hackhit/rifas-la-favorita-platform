'use client';

import { useEffect, useState, useCallback } from 'react';

// reCAPTCHA v3 Site Key
// Get yours at: https://www.google.com/recaptcha/admin
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '';

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

let isLoaded = false;
let isLoading = false;
const loadCallbacks: (() => void)[] = [];

/**
 * Load reCAPTCHA v3 script dynamically
 */
export function loadRecaptcha(): Promise<void> {
  return new Promise((resolve) => {
    if (isLoaded) {
      resolve();
      return;
    }

    if (isLoading) {
      loadCallbacks.push(resolve);
      return;
    }

    if (!RECAPTCHA_SITE_KEY) {
      console.warn('[reCAPTCHA] No site key provided. Set VITE_RECAPTCHA_SITE_KEY');
      resolve();
      return;
    }

    isLoading = true;

    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      isLoaded = true;
      isLoading = false;
      resolve();
      loadCallbacks.forEach((cb) => cb());
      loadCallbacks.length = 0;
    };

    script.onerror = () => {
      isLoading = false;
      console.error('[reCAPTCHA] Failed to load script');
      resolve();
    };

    document.head.appendChild(script);
  });
}

/**
 * Execute reCAPTCHA v3 and get a token
 * 
 * @param action - The action name (e.g., 'login', 'submit', 'purchase')
 * @returns Promise<string | null> - The reCAPTCHA token or null if failed
 * 
 * @example
 * const token = await executeRecaptcha('contact_form');
 * if (token) {
 *   // Send token to your server for verification
 *   await fetch('/api/contact', {
 *     method: 'POST',
 *     body: JSON.stringify({ token, ...formData })
 *   });
 * }
 */
export async function executeRecaptcha(action: string): Promise<string | null> {
  if (!RECAPTCHA_SITE_KEY) {
    console.warn('[reCAPTCHA] No site key provided');
    return null;
  }

  await loadRecaptcha();

  return new Promise((resolve) => {
    if (!window.grecaptcha) {
      console.error('[reCAPTCHA] grecaptcha not available');
      resolve(null);
      return;
    }

    window.grecaptcha.ready(async () => {
      try {
        const token = await window.grecaptcha!.execute(RECAPTCHA_SITE_KEY, { action });
        resolve(token);
      } catch (error) {
        console.error('[reCAPTCHA] Execution failed:', error);
        resolve(null);
      }
    });
  });
}

/**
 * Hook to use reCAPTCHA v3
 * 
 * @example
 * function ContactForm() {
 *   const { executeRecaptcha, isLoading, error } = useRecaptcha();
 *   
 *   const handleSubmit = async (data) => {
 *     const token = await executeRecaptcha('contact_form');
 *     if (!token) return;
 *     // Submit form with token
 *   };
 * }
 */
export function useRecaptcha() {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRecaptcha().then(() => setIsReady(true));
  }, []);

  const execute = useCallback(async (action: string): Promise<string | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const token = await executeRecaptcha(action);
      if (!token) {
        setError('Failed to execute reCAPTCHA');
      }
      return token;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'reCAPTCHA error');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    executeRecaptcha: execute,
    isReady,
    isLoading,
    error,
  };
}

/**
 * Verify reCAPTCHA token on the server
 * Call this in your API routes
 * 
 * @param token - The token from the client
 * @param secretKey - Your reCAPTCHA secret key (server-side only!)
 * @param minScore - Minimum score to accept (0.0 - 1.0, default 0.5)
 * 
 * @example
 * // In your API route
 * const isValid = await verifyRecaptchaToken(token, process.env.RECAPTCHA_SECRET_KEY);
 * if (!isValid) {
 *   return { error: 'Bot detected' };
 * }
 */
export async function verifyRecaptchaToken(
  token: string,
  secretKey: string,
  minScore: number = 0.5
): Promise<{ success: boolean; score?: number; action?: string; error?: string }> {
  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: secretKey,
        response: token,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      return { success: false, error: 'reCAPTCHA verification failed' };
    }

    if (data.score < minScore) {
      return { 
        success: false, 
        score: data.score, 
        error: `Score too low: ${data.score}` 
      };
    }

    return { 
      success: true, 
      score: data.score, 
      action: data.action 
    };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Verification error' 
    };
  }
}

/**
 * Component that loads reCAPTCHA automatically
 */
export function RecaptchaProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    loadRecaptcha();
  }, []);

  return <>{children}</>;
}

/**
 * Hide reCAPTCHA badge (allowed by Google's terms if you include text attribution)
 * Add this CSS to your global styles
 * 
 * .grecaptcha-badge { visibility: hidden; }
 * 
 * Then add this text near your form:
 * "This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply."
 */
export function RecaptchaDisclaimer() {
  return (
    <p className="text-xs text-gray-500 mt-4">
      Este sitio está protegido por reCAPTCHA y aplican la{' '}
      <a 
        href="https://policies.google.com/privacy" 
        target="_blank" 
        rel="noopener noreferrer"
        className="underline hover:text-gray-400"
      >
        Política de Privacidad
      </a>{' '}
      y los{' '}
      <a 
        href="https://policies.google.com/terms" 
        target="_blank" 
        rel="noopener noreferrer"
        className="underline hover:text-gray-400"
      >
        Términos de Servicio
      </a>{' '}
      de Google.
    </p>
  );
}
