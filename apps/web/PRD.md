# Product Requirements Document (PRD) - Plataforma Rifas La Favorita

**Versión:** 1.0.0
**Estado:** Pre-Producción / Listo para Despliegue
**Última Actualización:** 19 Diciembre 2025

---

## 1. Resumen Ejecutivo
"Rifas La Favorita" es una plataforma web moderna, progresiva (PWA) y segura diseñada para la venta y gestión de sorteos en línea en Venezuela y el mundo. La plataforma digitaliza la experiencia tradicional de rifas, permitiendo a los usuarios ver tickets disponibles de forma interactiva, realizar compras seguras, consultar resultados en tiempo real y verificar la transparencia de los sorteos.

El objetivo principal es transaccionar boletos de rifa de alto valor (vehículos, propiedades, efectivo) con una experiencia de usuario premium, rápida y confiable.

---

## 2. Objetivos del Producto
1.  **Conversión de Ventas:** Minimizar la fricción en el proceso de compra de tickets (Checkout en < 3 pasos).
2.  **Confianza y Seguridad:** Garantizar al usuario que la plataforma es legítima y segura mediante validaciones, HTTPS, políticas claras y pruebas sociales (ganadores anteriores).
3.  **Rendimiento:** Obtener puntuaciones >90 en Web Vitals para garantizar un SEO técnico sólido y una UX fluida en móviles (mercado principal).
4.  **Escalabilidad:** Soportar picos de tráfico durante los cierres de sorteos y transmisiones en vivo.

---

## 3. Especificaciones Técnicas (Tech Stack)

### Frontend
-   **Framework:** React 19 + TanStack Start (SSR/CSR híbrido).
-   **Routing:** TanStack Router (enrutamiento basado en tipos seguros).
-   **Estado & Caché:** TanStack Query (gestión asíncrona de datos).
-   **Lenguaje:** TypeScript (Estricto).
-   **Estilos:** Tailwind CSS v4 + Módulos CSS para animaciones específicas.
-   **Build Tool:** Vite (con optimización de chunks y minificación `esbuild`).

### Integraciones y Servicios
-   **Backend/CMS:** Strapi (Gestión de contenidos, sorteos y tickets).
-   **Base de Datos & Auth:** Supabase (PostgreSQL, Autenticación segura).
-   **Analítica:** Google Analytics 4 + Google Tag Manager.
-   **Observabilidad:** Sentry (Monitoreo de errores), Microsoft Clarity (Mapas de calor).
-   **Notificaciones:** Email (SMTP Relay) + WhatsApp Widget.
-   **Infraestructura:** Cloudflare Workers (Edge Computing) / Vercel.

---

## 4. Funcionalidades Principales (Features)

### 4.1. Módulo de Sorteos (Core)
-   **Listado de Sorteos:** Visualización de tarjetas con premios principales, barra de progreso y cuenta regresiva.
-   **Detalle de Sorteo:**
    -   Galería de imágenes de premios (Swiper).
    -   Selector de paquetes de tickets (Ej: 1 ticket x $35, 5 tickets x $150).
    -   **Disponibilidad en Tiempo Real:** Verificación de stock de tickets antes del checkout.

### 4.2. Sistema de Compra (Checkout)
-   **Carrito Rápido:** Compra directa sin carrito persistente complejo (Buy Now flow).
-   **Pasarela de Pago (Simulada/Manual):** Reporte de pago vía transferencia/Pago Móvil con subida de comprobante.
-   **Validación de Formularios:** Uso de `useSecureForm` con protección contra spam, rate limiting y sanitización de inputs.
-   **Confirmación:** Generación de recibo digital y envío de correo electrónico.

### 4.3. Gestión de Usuarios
-   **Autenticación:** Login y Registro (Email/Password).
-   **Perfil de Usuario:** Historial de compras, tickets activos, estado de verificación.
-   **Seguridad:** Tokens JWT con rotación, protección CSRF y manejo seguro de sesiones.

### 4.4. Resultados y Ganadores
-   **Verificador de Tickets:** Buscador para que el usuario ingrese su número de cédula o ticket y vea si ganó.
-   **Mural de Ganadores:** Sección visual con fotos de ganadores anteriores para generar confianza (Prueba Social).

### 4.5. PWA y Offline
-   **Instalabilidad:** Manifest.json configurado para instalación en Home Screen.
-   **Modo Offline:** Service Worker con estrategia "Network First" para contenido crítico y "Cache First" para assets estáticos. Notificación de "Sin conexión".

---

## 5. Requerimientos No Funcionales

### 5.1. Seguridad
-   **Headers HTTP:** Implementación de HSTS, X-Content-Type-Options, y CSP básico.
-   **Protección de Datos:** Sanitización de HTML en todos los inputs de usuario.
-   **Rate Limiting:** Middleware para prevenir ataques de fuerza bruta en login y formularios.

### 5.2. SEO y Marketing
-   **Metadatos:** Títulos y descripciones dinámicos por sorteo (React Helmet Async).
-   **Open Graph:** Imágenes optimizadas para compartir en WhatsApp/Facebook.
-   **Sitemap & Robots:** Generación automática y directivas claras.
-   **Schema.org:** Marcado JSON-LD para "Raffle" y "Product".

### 5.3. Navegación
-   **Responsividad:** Diseño Mobile-First perfecto hasta 320px de ancho.
-   **Accesibilidad:** Contraste de colores (WCAG AA), etiquetas ARIA en componentes interactivos.

---

## 6. Plan de Testing y QA

### 6.1. Pruebas Automatizadas
-   **Unitarias:** Vitest para funciones críticas (helpers de fecha, validadores monetarios).
-   **Linting:** ESLint + Prettier para consistencia de código.
-   **Type Checking:** `tsc --noEmit` obligatorio antes del build.

### 6.2. Smoke Test Manual (Pre-Deploy)
1.  Completar un flujo de compra de principio a fin como usuario invitado.
2.  Registrar un nuevo usuario y loguearse.
3.  Probar el formulario de contacto (envío de email).
4.  Verificar carga de imágenes en carrusel en móvil (3G simulado).
5.  Validar redirección 404 personalizada.

---

## 7. Roadmap Futuro (Post-MVP)
-   [ ] Integración automatizada con pasarelas de pago (Binance Pay, Zelle API).
-   [ ] Sistema de referidos (Gana tickets por invitar amigos).
-   [ ] Sorteos instantáneos (Rasca y Gana digital).
-   [ ] Panel de administración interno (Dashboard React Admin) separado del CMS.

---

**Aprobado por:** Equipo de Desarrollo / Product Owner
