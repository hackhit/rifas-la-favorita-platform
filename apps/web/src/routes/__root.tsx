import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { HelmetProvider } from 'react-helmet-async'

import Header from '../components/Header'
import { GtmTracker } from '../components/GtmTracker'
import { GTM_ID } from '../lib/gtm'
import { GaTracker } from '../components/GaTracker'
import { GA_MEASUREMENT_ID } from '../lib/ga'

import { GlobalTracker } from '../components/GlobalTracker'
import { WebVitalsReporter } from '../components/WebVitalsReporter'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

import NotFound from '../components/NotFound'
import { SentryErrorBoundary, RouteErrorComponent } from '../components/SentryErrorBoundary'
import { WhatsAppWidget } from '../components/WhatsAppWidget'
import { ToastProvider } from '../components/Toast'
import { DialogProvider } from '../components/Dialog'
import { ClarityTracker } from '../lib/clarity'
import { AuthProvider } from '../lib/auth'

export const Route = createRootRouteWithContext<MyRouterContext>()({
  notFoundComponent: NotFound,
  errorComponent: RouteErrorComponent,
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Rifas La Favorita | Sorteos y Premios de Barinas para el Mundo',
      },
      {
        name: 'description',
        content:
          'Participa en los mejores sorteos con Rifas La Favorita. Premios como fincas, camionetas y dinero en efectivo. Garantía y confianza.',
      },
      // Open Graph / Facebook / LinkedIn / Discord / Slack
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:url',
        content: 'https://www.lafavoritarifas.com',
      },
      {
        property: 'og:title',
        content: 'Rifas La Favorita | Sorteos y Premios de Venezuela para el Mundo',
      },
      {
        property: 'og:description',
        content: '¡Atrapa tu suerte! Participa en los sorteos más confiables de Venezuela. Premios reales y entrega garantizada.',
      },
      {
        property: 'og:image',
        content: 'https://www.lafavoritarifas.com/social-preview.jpg',
      },
      {
        property: 'og:image:width',
        content: '1200',
      },
      {
        property: 'og:image:height',
        content: '630',
      },
      {
        property: 'og:image:alt',
        content: 'Rifas La Favorita - Atrapa tu suerte',
      },
      {
        property: 'og:site_name',
        content: 'Rifas La Favorita',
      },
      
      // Twitter / X / Bluesky / Mastodon
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:site',
        content: '@rifaslafavorita',
      },
      {
        name: 'twitter:url',
        content: 'https://www.x.com/rifaslafavorita',
      },
      {
        name: 'twitter:title',
        content: 'Rifas La Favorita | ¡Atrapa tu suerte!',
      },
      {
        name: 'twitter:description',
        content: 'La plataforma de sorteos líder en Venezuela. ¡Premios increíbles te esperan! Camionetas, Motos y Dinero en efectivo.',
      },
      {
        name: 'twitter:image',
        content: 'https://www.lafavoritarifas.com/social-preview.jpg',
      },

      // General / Discord Colors
      {
        name: 'theme-color',
        content: '#f59e0b', // Amber-500
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-VE" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* Preconnect to Google Fonts for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* PWA Configuration */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#f59e0b" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="La Favorita" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="Rifas La Favorita" />
        <meta name="msapplication-TileColor" content="#050505" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        {/* Content Security Policy - allows eval for dev tools */}
        <meta 
          httpEquiv="Content-Security-Policy" 
          content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: blob:; connect-src 'self' https://*.supabase.co https://*.google-analytics.com https://*.analytics.google.com https://api.instagram.com; frame-src 'self' https://www.google.com https://maps.google.com"
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
             __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
             new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
             j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
             'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
             })(window,document,'script','dataLayer','${GTM_ID}');`
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google Analytics 4 (Dual Setup with GTM) */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              
              gtag('config', '${GA_MEASUREMENT_ID}', { 
                send_page_view: false,
                debug_mode: ${import.meta.env.DEV},
                cookie_flags: 'SameSite=None;Secure'
              });
            `
          }}
        />
        {/* End Google Analytics 4 */}

        {/* Advanced Schema JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "EntertainmentBusiness",
                  "@id": "https://www.lafavoritarifas.com/#organization",
                  "name": "Rifas La Favorita",
                  "alternateName": "La Favorita Rifas",
                  "legalName": "Inversiones La Favorita C.A.",
                  "url": "https://www.lafavoritarifas.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://www.lafavoritarifas.com/logo-new.jpg",
                    "width": 512,
                    "height": 512
                  },
                  "image": {
                     "@type": "ImageObject",
                     "url": "https://www.lafavoritarifas.com/social-preview.jpg",
                     "width": 1200,
                     "height": 630
                  },
                  "description": "Plataforma líder en sorteos y rifas en Venezuela. Participa por vehículos, motos y premios en efectivo con total seguridad y transparencia. Garantía de pago inmediato.",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Calle Principal de Socopó, Frente a la Plaza Bolívar",
                    "addressLocality": "Socopó",
                    "addressRegion": "Barinas",
                    "postalCode": "5201",
                    "addressCountry": "VE"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 8.2166667,
                    "longitude": -70.8427902
                  },
                  "telephone": [
                    "+584262750225",
                    "+584165424374",
                    "+584167452305"
                  ],
                  "email": "contacto@lafavoritarifas.com",
                  "priceRange": "$$",
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday"
                    ],
                    "opens": "08:00",
                    "closes": "18:00"
                  },
                  "sameAs": [
                    "https://www.facebook.com/rifaslafavorita",
                    "https://www.instagram.com/rifaslafavorita",
                    "https://www.x.com/rifaslafavorita"
                  ],
                  "areaServed": {
                    "@type": "Country",
                    "name": "Venezuela"
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+584165424374",
                    "contactType": "customer service",
                    "areaServed": "VE",
                    "availableLanguage": "Spanish"
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.lafavoritarifas.com/#website",
                  "url": "https://www.lafavoritarifas.com",
                  "name": "Rifas La Favorita",
                  "description": "Sorteos y Premios de Venezuela para el Mundo",
                  "publisher": {
                    "@id": "https://www.lafavoritarifas.com/#organization"
                  },
                  "inLanguage": "es-VE"
                }
              ]
            })
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0" 
            width="0" 
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        
        <SentryErrorBoundary>
          <AuthProvider>
            <ToastProvider>
              <DialogProvider>
                <HelmetProvider>
                  <ClarityTracker />
                  <GtmTracker />
                  <GaTracker />
                  <GlobalTracker />
                  <WebVitalsReporter />
                  <Header />
                  {children}
                  <WhatsAppWidget />
                </HelmetProvider>
              </DialogProvider>
            </ToastProvider>
          </AuthProvider>
        </SentryErrorBoundary>
        {/* TanStackDevtools desactivado - descomentar para debugging
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        */}
        <Scripts />
      </body>
    </html>
  )
}
