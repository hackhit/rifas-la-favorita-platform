export const GA_MEASUREMENT_ID = 'G-70L533PN0F';
export const GA_STREAM_ID = '12263295724';

type GTagEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  [key: string]: any;
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

// 1. Configuración Inicial (Page Views manuales para SPA)
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
      send_page_view: true // Manual trigger only
    });
  }
};

// 2. Eventos Personalizados (e.g. 'comprar_ticket', 'ver_video')
export const event = ({ action, category, label, value, ...rest }: GTagEvent) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
      ...rest,
    });
  }
};

// 3. Login / User ID (Crucial para Cross-Device Tracking)
export const setUserId = (userId: string | null) => {
  if (typeof window !== 'undefined' && window.gtag && userId) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      user_id: userId,
    });
    
    // Set user properties for audience segmentation
    window.gtag('set', 'user_properties', {
      crm_id: userId,
      user_type: 'registered_member'
    });
  }
};

// 4. E-commerce: Begin Checkout
export const beginCheckout = (items: any[], value: number, currency = 'USD') => {
    event({
        action: 'begin_checkout',
        currency,
        value,
        items
    })
}

// 5. E-commerce: Purchase
export const purchase = (transactionId: string, value: number, items: any[], currency = 'USD') => {
    event({
        action: 'purchase',
        transaction_id: transactionId,
        value,
        currency,
        items
    })
}
