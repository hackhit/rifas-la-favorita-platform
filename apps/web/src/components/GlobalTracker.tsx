
import { useEffect } from 'react'
import { useLocation } from '@tanstack/react-router'
import { pushEvent } from '../lib/gtm'
import { event as gaEvent } from '../lib/ga'

export function GlobalTracker() {
  const location = useLocation()

  // 1. Navegación / Pageviews (Manejado por GaTracker y GtmTracker, pero aquí podemos reforzar clicks de navegacion si se requiere)
  // Este componente se enfoca en INTERACCIONES (Clicks)

  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      // Buscar el elemento ancla o botón más cercano
      const target = (event.target as HTMLElement).closest('a, button') as HTMLElement | null

      if (!target) return

      // --- LOGICA DE RASTREO ---
      
      const trackName = target.getAttribute('data-track')
      const trackLocation = target.getAttribute('data-location') || 'unknown'
      const href = target.getAttribute('href')
      const text = target.innerText || target.textContent || 'no_text'

      // 1. Clics explícitos marcados (data-track)
      if (trackName) {
        const eventData = {
          event_category: 'interaction',
          event_label: text.slice(0, 50),
          location: trackLocation,
          destination: href
        }
        
        // Enviar a GA4
        gaEvent({
            action: trackName,
            category: 'interaction',
            label: text.slice(0, 50),
            location: trackLocation,
            destination: href
        })
        
        // Enviar a GTM
        pushEvent(trackName, eventData)
        
        return
      }

      // 2. Enlaces Externos (Outbound)
      if (target.tagName === 'A' && href && href.startsWith('http') && !href.includes(window.location.hostname)) {
        // Detectar si es WhatsApp
        if (href.includes('wa.me') || href.includes('whatsapp.com')) {
          gaEvent({ action: 'contact_whatsapp', category: 'contact', label: 'link_click', destination: href })
          pushEvent('contact_whatsapp', { location: 'link_click', destination: href })
          return
        }

        // Detectar si es Mailto
        if (href.startsWith('mailto:')) {
          gaEvent({ action: 'contact_email', category: 'contact', label: href.replace('mailto:', '') })
          pushEvent('contact_email', { email: href.replace('mailto:', '') })
          return
        }
        
        // Enlace externo genérico
        gaEvent({ action: 'outbound_link', category: 'navigation', label: text, url: href })
        pushEvent('outbound_link', { url: href, text_clic: text })
      }

      // 3. Navegación Interna (Opcional, GA4 ya lo hace, pero GTM puede beneficiarse)
      // Si es un link interno, podemos traquear 'navigation_click' si se desea granularidad extrema.
      if (target.tagName === 'A' && href && (href.startsWith('/') || href.includes(window.location.hostname))) {
        // pushToDataLayer({ event: 'internal_nav_click', destination: href, text: text })
      }
    }

    document.addEventListener('click', handleGlobalClick)

    return () => {
      document.removeEventListener('click', handleGlobalClick)
    }
  }, [location.pathname]) // Reiniciar si cambia la ruta (aunque el listener es global, esto ayuda a limpiar si el componente se desmonta)

  return null
}
