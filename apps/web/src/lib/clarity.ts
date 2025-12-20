'use client';

import { useEffect } from 'react';

// Microsoft Clarity Project ID
// Get yours at: https://clarity.microsoft.com/
const CLARITY_PROJECT_ID = import.meta.env.VITE_CLARITY_ID || 'YOUR_CLARITY_ID';

declare global {
  interface Window {
    clarity?: (method: string, ...args: unknown[]) => void;
  }
}

/**
 * Initialize Microsoft Clarity for heatmaps and session replay
 * 
 * Features:
 * - Heatmaps: See where users click
 * - Session recordings: Watch user sessions
 * - Scrollmaps: See how far users scroll
 * - Rage clicks detection: Find friction points
 * - Dead clicks detection: Find broken elements
 * - Quick backs: Detect navigation issues
 * 
 * @see https://clarity.microsoft.com/
 */
export function initClarity(): void {
  if (typeof window === 'undefined') return;
  if (!CLARITY_PROJECT_ID || CLARITY_PROJECT_ID === 'YOUR_CLARITY_ID') {
    if (import.meta.env.DEV) {
      console.log('[Clarity] No project ID set. Set VITE_CLARITY_ID in your environment.');
    }
    return;
  }

  // Don't initialize in development to avoid polluting data
  if (import.meta.env.DEV) {
    console.log('[Clarity] Skipping initialization in development mode');
    return;
  }

  // Clarity initialization script
  (function(c: Window & { clarity?: { q?: unknown[] } & ((...args: unknown[]) => void) }, l: Document, a: 'clarity', r: 'script', i: string, t?: HTMLScriptElement, y?: Element) {
    (c as unknown as Record<string, unknown>)[a] = (c as unknown as Record<string, unknown>)[a] || function(...args: unknown[]) {
      const fn = (c as unknown as Record<string, { q?: unknown[] }>)[a];
      if (fn) {
        fn.q = fn.q || [];
        fn.q.push(args);
      }
    };
    t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0];
    y?.parentNode?.insertBefore(t, y);
  })(window as Window & { clarity?: { q?: unknown[] } & ((...args: unknown[]) => void) }, document, 'clarity', 'script', CLARITY_PROJECT_ID);

  console.log('[Clarity] Initialized with project:', CLARITY_PROJECT_ID);
}

/**
 * Set custom user ID for Clarity (useful for logged-in users)
 */
export function clarityIdentify(userId: string, sessionId?: string, pageId?: string): void {
  if (typeof window !== 'undefined' && window.clarity) {
    window.clarity('identify', userId, sessionId, pageId);
  }
}

/**
 * Set custom tags for filtering sessions
 */
export function claritySetTag(key: string, value: string): void {
  if (typeof window !== 'undefined' && window.clarity) {
    window.clarity('set', key, value);
  }
}

/**
 * Track custom events
 */
export function clarityEvent(eventName: string): void {
  if (typeof window !== 'undefined' && window.clarity) {
    window.clarity('event', eventName);
  }
}

/**
 * Upgrade the session to be prioritized for review
 * Use this for important conversions (e.g., purchases)
 */
export function clarityUpgrade(reason: string): void {
  if (typeof window !== 'undefined' && window.clarity) {
    window.clarity('upgrade', reason);
  }
}

/**
 * React component to initialize Clarity
 */
export function ClarityTracker(): null {
  useEffect(() => {
    initClarity();
  }, []);

  return null;
}

/**
 * Hook to use Clarity methods
 */
export function useClarity() {
  return {
    identify: clarityIdentify,
    setTag: claritySetTag,
    event: clarityEvent,
    upgrade: clarityUpgrade,
  };
}
