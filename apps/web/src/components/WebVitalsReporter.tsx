
import { useEffect } from 'react';
import { onCLS, onINP, onLCP, onFCP, onTTFB, type Metric } from 'web-vitals/attribution';

// Tipado extendido para Navigator (Network API & Device Memory)
interface NetworkInformation extends EventTarget {
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
  rtt?: number;
  downlink?: number;
  saveData?: boolean;
}

declare global {
  interface Navigator {
    connection?: NetworkInformation;
    deviceMemory?: number;
  }
}

/**
 * Reporte Avanzado de Core Web Vitals
 * Captura métricas críticas con contexto de atribución (Debugging real).
 */
export function WebVitalsReporter() {
  useEffect(() => {
    // Función auxiliar para obtener contexto del dispositivo/red
    const getContextData = () => {
       const nav = navigator as Navigator;
       return {
           net_type: nav.connection ? nav.connection.effectiveType : 'unknown',
           net_downlink: nav.connection ? nav.connection.downlink : 0,
           net_rtt: nav.connection ? nav.connection.rtt : 0,
           device_mem: nav.deviceMemory ? `${nav.deviceMemory}GB` : 'unknown',
           hw_concurrency: navigator.hardwareConcurrency || 'unknown',
           page_visibility: document.visibilityState
       };
    };

    const sendToAnalytics = (metric: Metric) => {
        const context = getContextData();
        const attr = (metric as any).attribution; // Acceso a la atribución detallada
        
        // Payload base
        const baseData = {
            metric_name: metric.name,
            metric_value: metric.value, // Raw value
            metric_rating: metric.rating, // 'good' | 'needs-improvement' | 'poor'
            metric_delta: metric.delta,
            metric_nav_type: metric.navigationType,
            ...context
        };

        // Enriquecimiento específico por métrica (Root Cause Analysis)
        const debugData: Record<string, any> = {};

        switch (metric.name) {
            case 'LCP':
                debugData.lcp_element = attr.element ? (attr.element as HTMLElement).tagName.toLowerCase() + (attr.element.id ? `#${attr.element.id}` : '') + (attr.element.className ? `.${attr.element.className}` : '') : 'unknown';
                debugData.lcp_url = attr.url;
                debugData.lcp_load_delay = attr.resourceLoadDelay;
                debugData.lcp_load_time = attr.resourceLoadTime;
                debugData.lcp_render_delay = attr.elementRenderDelay;
                break;
            case 'CLS':
                debugData.cls_shift_target = attr.largestShiftTarget ? (attr.largestShiftTarget as HTMLElement).tagName.toLowerCase() + (attr.largestShiftTarget.id ? `#${attr.largestShiftTarget.id}` : '') : 'none';
                debugData.cls_shift_time = attr.largestShiftTime;
                debugData.cls_load_state = attr.loadState;
                break;
            case 'INP':
                debugData.inp_target = attr.interactionTarget ? (attr.interactionTarget as HTMLElement).tagName.toLowerCase() + (attr.interactionTarget.className ? `.${attr.interactionTarget.className}` : '') : 'unknown';
                debugData.inp_type = attr.interactionType;
                debugData.inp_input_delay = attr.inputDelay;
                debugData.inp_processing_duration = attr.processingDuration;
                debugData.inp_presentation_delay = attr.presentationDelay;
                debugData.inp_load_state = attr.loadState;
                break;
            case 'TTFB':
                debugData.ttfb_waiting = attr.waitingTime;
                debugData.ttfb_dns = attr.dnsTime;
                debugData.ttfb_connection = attr.connectionTime;
                debugData.ttfb_request = attr.requestTime;
                break;
        }

        const fullPayload = { ...baseData, ...debugData };

        // 1. Enviar a GTM (DataLayer) Raw y Detallado
        // @ts-ignore
        if (typeof window !== 'undefined' && window.dataLayer) {
             // @ts-ignore
             window.dataLayer.push({
                event: 'core_web_vitals', // Evento unificado
                ...fullPayload
             });
        }

        // 2. Enviar a GA4 (Eventos nativos optimizados)
        // @ts-ignore
        if (typeof window !== 'undefined' && window.gtag) {
             // GA4 prefiere enteros para 'value', CLS se multiplica por 1000 para precisión
             const gaValue = metric.name === 'CLS' ? Math.round(metric.value * 1000) : Math.round(metric.value);
             
             // @ts-ignore
             window.gtag('event', metric.name, {
                value: gaValue,
                event_category: 'Web Vitals',
                event_label: metric.id,
                non_interaction: true,
                ...fullPayload // Enviamos todas las dimensiones personalizadas
             });
        }

        // 3. Logger para Desarrolladores (Estilo Consola Pro)
        const styles = {
            good: 'color: #0cce6b; font-weight: bold; padding: 2px 4px; background: #0cce6b11; border-radius: 3px;',
            'needs-improvement': 'color: #ffa400; font-weight: bold; padding: 2px 4px; background: #ffa40011; border-radius: 3px;',
            poor: 'color: #ff4e42; font-weight: bold; padding: 2px 4px; background: #ff4e4211; border-radius: 3px;'
        };
        
        console.groupCollapsed(`%c[Vitals] ${metric.name}: ${metric.value.toFixed(2)} (${metric.rating})`, styles[metric.rating as keyof typeof styles] || '');
        console.log('📈 Stat:', metric.name);
        console.log('📊 Rating:', metric.rating);
        console.log('📉 Delta:', metric.delta);
        console.log('🔍 Diagnostics:', debugData);
        console.log('🌐 Context:', context);
        if (attr.element) console.log('🎯 LCP Element:', attr.element);
        if (attr.largestShiftTarget) console.log('🤸 CLS Target:', attr.largestShiftTarget);
        console.groupEnd();
    };

    onCLS(sendToAnalytics);
    onINP(sendToAnalytics);
    onLCP(sendToAnalytics);
    onFCP(sendToAnalytics);
    onTTFB(sendToAnalytics);

  }, []);

  return null;
}
