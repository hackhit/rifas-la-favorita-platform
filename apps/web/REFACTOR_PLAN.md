# 🏗️ RIFAS LA FAVORITA - Plan de Refactorización Enterprise

> **Documento de Auditoría Técnica y Roadmap de Mejoras**  
> **Fecha:** 2025-12-19  
> **Versión:** 1.0.0  
> **Stack:** TanStack Start + Router + Query + Form + Vite + React 19 + TailwindCSS v4 + shadcn/ui

---

## 📋 ÍNDICE

1. [Auditoría Técnica (Diagnóstico)](#1-auditoría-técnica-diagnóstico)
2. [Arquitectura Target](#2-arquitectura-target)
3. [Roadmap por Fases](#3-roadmap-por-fases)
4. [Checklist de Refactor](#4-checklist-de-refactor)
5. [Métricas Recomendadas](#5-métricas-recomendadas)

---

## 1. AUDITORÍA TÉCNICA (DIAGNÓSTICO)

### 1.1 Estado Actual del Proyecto

#### 📁 Estructura de Carpetas Actual
```
apps/web/
├── middleware.ts              ✅ Implementado (669 líneas)
├── src/
│   ├── routes/                30 archivos (rutas TanStack Router)
│   │   ├── __root.tsx         ✅ Layout principal bien estructurado
│   │   ├── index.tsx          ✅ Home page
│   │   ├── checkout/          ✅ Flujo de pago
│   │   ├── sorteos/           ✅ Listado de rifas
│   │   ├── admin/             ⚠️ Solo placeholder
│   │   └── demo/              🔴 9 archivos de demo a limpiar
│   ├── components/            43 componentes
│   │   ├── ui/                6 componentes shadcn/ui
│   │   └── [resto]            25 componentes de negocio
│   ├── lib/                   9 archivos de utilidades
│   ├── services/              2 servicios (raffleService, instagramService)
│   ├── hooks/                 1 hook (usePWA)
│   ├── integrations/          TanStack Query provider
│   └── types/                 1 archivo (instagram.ts)
├── public/                    33 assets estáticos
└── [configs]                  Vite, TS, Wrangler, ESLint, Prettier
```

#### 🔌 Integraciones Actuales
| Tecnología | Estado | Notas |
|------------|--------|-------|
| TanStack Router | ✅ Implementado | v1.132.0, rutas bien definidas |
| TanStack Query | ✅ Implementado | v5.66.5, sin configuración de defaults |
| TanStack Form | ✅ Implementado | v1.27.5, usado en login/perfil/checkout |
| TanStack Start | ✅ Implementado | SSR con Cloudflare Workers |
| Supabase | ⚠️ Parcial | Solo cliente inicializado, no usado activamente |
| Sentry | ✅ Implementado | Error tracking + replay configurado |
| Google Analytics 4 | ✅ Implementado | Con GTM y GA4 dual |
| Microsoft Clarity | ✅ Implementado | Heatmaps habilitados |
| PWA | ✅ Implementado | Service worker + manifest |
| Web Vitals | ✅ Implementado | Reporter con GA4 |

---

### 1.2 Lista de Problemas (P0/P1/P2)

#### 🔴 P0 - CRÍTICOS (Bloquean producción)

| ID | Problema | Impacto | Evidencia | Solución |
|----|----------|---------|-----------|----------|
| P0-001 | **Tokens en localStorage** | ⚠️ SEGURIDAD | `lib/auth.tsx:21,35` - JWT almacenado en localStorage | Migrar a httpOnly cookies o memory storage |
| P0-002 | **No hay validación con Zod** | Datos no validados llegan al backend | Formularios sin schema validation | Implementar Zod en todos los forms |
| P0-003 | **Checkout sin idempotencia** | Posible duplicación de órdenes | `checkout/$sorteoId.tsx` - mutación sin idempotency key | Agregar idempotency key en header |
| P0-004 | **API client sin retry/timeout** | Requests colgados, UX pobre | `lib/api.ts` - fetch sin timeout ni retry | Implementar cliente HTTP robusto |
| P0-005 | **Errores TS sin resolver** | Build inestable | `tsc_errors.txt` - 14+ errores de tipos | Corregir errores de tipado |
| P0-006 | **Demo routes en producción** | Código muerto + surface attack | `/routes/demo/*` - 9 archivos | Eliminar o mover a branch separado |

#### 🟠 P1 - ALTOS (Afectan UX/mantenibilidad)

| ID | Problema | Impacto | Evidencia | Solución |
|----|----------|---------|-----------|----------|
| P1-001 | **QueryClient sin defaults** | Cache inconsistente | `root-provider.tsx:4` - QueryClient vacío | Configurar staleTime, retry, gcTime |
| P1-002 | **No hay Error Boundary global** | Crashes sin fallback | Solo Sentry, no UI de error | Agregar SentryErrorBoundary en __root |
| P1-003 | **Auth state duplicado** | Inconsistencias | React Context + localStorage independientes | Unificar con TanStack Query |
| P1-004 | **Componentes sin memoización** | Renders innecesarios | Componentes grandes sin React.memo | Optimizar con React Compiler |
| P1-005 | **No hay estados de loading/error UI** | UX inconsistente | Cada componente maneja distinto | Crear componentes reutilizables |
| P1-006 | **Rutas admin no funcionales** | Feature incompleto | `/admin.tsx` solo placeholder | Implementar o eliminar |
| P1-007 | **RaffleService con datos mock** | No hay backend real | `raffleService.ts:17` - MOCK_RAFFLES | Conectar con Supabase/API real |
| P1-008 | **Formularios sin feedback visual** | UX pobre en validación | No hay mensajes de error inline | Agregar field errors |

#### 🟡 P2 - MEDIOS (Technical debt)

| ID | Problema | Impacto | Evidencia | Solución |
|----|----------|---------|-----------|----------|
| P2-001 | **Imports no organizados** | Legibilidad | Imports mezclados sin orden | Configurar ESLint import sort |
| P2-002 | **Tipos incompletos** | Mantenibilidad | `user: any` en auth.tsx:5 | Definir interfaces completas |
| P2-003 | **Barrel exports inconsistentes** | DX | Solo `ui/index.ts` tiene barrel | Crear index.ts en features |
| P2-004 | **Componentes templates sin usar** | Bloat | `/components/templates/` | Eliminar código muerto |
| P2-005 | **Service worker básico** | PWA parcial | `/public/sw.js` muy simple | Mejorar caching strategies |
| P2-006 | **No hay tests** | Regresiones | 0% coverage | Implementar Vitest |
| P2-007 | **Hardcoded WhatsApp numbers** | Mantenibilidad | Números duplicados en varios archivos | Centralizar en config |
| P2-008 | **CSS inline en componentes** | Consistencia | Mezcla de Tailwind inline | Extraer a clases reutilizables |

---

### 1.3 Riesgos del Checkout

| Riesgo | Severidad | Estado Actual | Mitigación |
|--------|-----------|---------------|------------|
| **Duplicidad de órdenes** | 🔴 CRÍTICO | Sin idempotency key en mutation | Agregar `X-Idempotency-Key` header |
| **Estados incoherentes** | 🔴 CRÍTICO | Polling cada 3s sin reconciliación | Usar TanStack Query invalidation |
| **Validaciones débiles** | 🟠 ALTO | Form sin Zod schema | Validar client + server side |
| **Latencia sin feedback** | 🟠 ALTO | Solo spinner básico | Skeleton + optimistic UI |
| **Pérdida de sesión** | 🟠 ALTO | Token en localStorage puede expirar mid-checkout | Refresh token flow |
| **Falta de confirmación** | 🟡 MEDIO | Redirect directo a Stripe | Modal de confirmación previo |
| **Sin tracking de abandono** | 🟡 MEDIO | No hay eventos de abandono | Agregar GA4 events |

---

### 1.4 Análisis de Rutas

#### Rutas Públicas
| Ruta | Archivo | Estado | Notas |
|------|---------|--------|-------|
| `/` | `index.tsx` | ✅ OK | Home page completa |
| `/nosotros` | `nosotros.tsx` | ✅ OK | About page |
| `/sorteos` | `sorteos/index.tsx` | ✅ OK | Listado de rifas |
| `/sorteos/:id` | `sorteos/$sorteoId.tsx` | ✅ OK | Detalle de rifa |
| `/ganadores` | `ganadores.tsx` | ✅ OK | Historial de ganadores |
| `/resultados` | `resultados.tsx` | ✅ OK | Resultados de sorteos |
| `/contacto` | `contacto.tsx` | ✅ OK | Formulario de contacto |
| `/ayuda` | `ayuda.tsx` | ✅ OK | FAQ + Help center |
| `/terminos` | `terminos.tsx` | ✅ OK | Términos y condiciones |
| `/privacidad` | `privacidad.tsx` | ✅ OK | Política de privacidad |
| `/juego-responsable` | `juego-responsable.tsx` | ✅ OK | Responsible gaming |
| `/login` | `login.tsx` | ⚠️ Mejorar | Sin validación Zod |
| `/registro` | `registro.tsx` | ⚠️ Mejorar | Sin validación Zod |

#### Rutas Protegidas
| Ruta | Archivo | Estado | Notas |
|------|---------|--------|-------|
| `/perfil` | `perfil.tsx` | ⚠️ Mejorar | useEffect redirect, no loader |
| `/mis-tickets` | `mis-tickets.tsx` | ⚠️ Mejorar | Necesita datos reales |
| `/checkout/:id` | `checkout/$sorteoId.tsx` | 🔴 Crítico | Sin idempotencia |
| `/checkout/success` | `checkout/success.tsx` | ✅ OK | Confirmación |
| `/checkout/cancel` | `checkout/cancel.tsx` | ✅ OK | Cancelación |

#### Rutas Admin
| Ruta | Archivo | Estado | Notas |
|------|---------|--------|-------|
| `/admin` | `admin.tsx` | 🔴 Placeholder | Sin implementación |
| `/admin/*` | `admin/*.tsx` | 🔴 Falta | Dashboard no existe |

#### Rutas Demo (A ELIMINAR)
| Ruta | Archivo | Acción |
|------|---------|--------|
| `/demo/*` | 9 archivos | 🗑️ Eliminar |

---

## 2. ARQUITECTURA TARGET

### 2.1 Estructura de Carpetas Propuesta

```
apps/web/
├── 📁 src/
│   ├── 📁 app/                          # Shell de aplicación
│   │   ├── providers.tsx                # React providers (Query, Auth, Toast)
│   │   ├── head.tsx                     # Meta tags globales
│   │   └── analytics.tsx                # GTM, GA4, Clarity setup
│   │
│   ├── 📁 routes/                       # TanStack Router routes
│   │   ├── __root.tsx                   # Root layout (mantener)
│   │   ├── index.tsx                    # Home
│   │   ├── (public)/                    # Grupo de rutas públicas
│   │   │   ├── nosotros.tsx
│   │   │   ├── sorteos/
│   │   │   ├── ganadores.tsx
│   │   │   └── ...
│   │   ├── (auth)/                      # Grupo de rutas de auth
│   │   │   ├── login.tsx
│   │   │   └── registro.tsx
│   │   ├── (protected)/                 # Grupo de rutas protegidas
│   │   │   ├── perfil.tsx
│   │   │   ├── mis-tickets.tsx
│   │   │   └── checkout/
│   │   └── (admin)/                     # Grupo de rutas admin
│   │       └── admin/
│   │
│   ├── 📁 features/                     # Dominios de negocio
│   │   ├── 📁 rifas/
│   │   │   ├── api/                     # Queries y mutations
│   │   │   │   ├── queries.ts           # useRaffles, useRaffle
│   │   │   │   └── mutations.ts         # usePurchaseTicket
│   │   │   ├── components/              # Componentes del dominio
│   │   │   │   ├── RaffleCard.tsx
│   │   │   │   ├── RaffleList.tsx
│   │   │   │   └── RaffleCountdown.tsx
│   │   │   ├── types.ts                 # Tipos del dominio
│   │   │   ├── utils.ts                 # Helpers del dominio
│   │   │   └── index.ts                 # Barrel export
│   │   │
│   │   ├── 📁 checkout/
│   │   │   ├── api/
│   │   │   │   ├── queries.ts           # useOrder, usePaymentStatus
│   │   │   │   └── mutations.ts         # useCreateCheckout
│   │   │   ├── components/
│   │   │   │   ├── CheckoutForm.tsx
│   │   │   │   ├── OrderSummary.tsx
│   │   │   │   └── PaymentMethods.tsx
│   │   │   ├── schemas.ts               # Zod schemas
│   │   │   ├── types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 auth/
│   │   │   ├── api/
│   │   │   │   ├── queries.ts           # useCurrentUser
│   │   │   │   └── mutations.ts         # useLogin, useLogout, useRegister
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── RegisterForm.tsx
│   │   │   │   └── ProtectedRoute.tsx
│   │   │   ├── context.tsx              # AuthProvider
│   │   │   ├── schemas.ts               # Zod: loginSchema, registerSchema
│   │   │   ├── types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 tickets/
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── types.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 orders/
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── types.ts
│   │   │   └── index.ts
│   │   │
│   │   └── 📁 profile/
│   │       ├── api/
│   │       ├── components/
│   │       ├── schemas.ts
│   │       └── index.ts
│   │
│   ├── 📁 shared/                       # Código compartido entre features
│   │   ├── 📁 components/               # Componentes genéricos de UI
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── PageLayout.tsx
│   │   │   ├── feedback/
│   │   │   │   ├── LoadingSpinner.tsx
│   │   │   │   ├── LoadingSkeleton.tsx
│   │   │   │   ├── ErrorState.tsx
│   │   │   │   ├── EmptyState.tsx
│   │   │   │   └── Toast.tsx
│   │   │   ├── data-display/
│   │   │   │   ├── CountdownTimer.tsx
│   │   │   │   └── CurrencyDisplay.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 hooks/
│   │   │   ├── usePWA.ts
│   │   │   ├── useMediaQuery.ts
│   │   │   ├── useDebounce.ts
│   │   │   └── index.ts
│   │   │
│   │   └── 📁 utils/
│   │       ├── cn.ts                    # className merger
│   │       ├── formatters.ts            # date, currency formatters
│   │       └── index.ts
│   │
│   ├── 📁 services/                     # Capa de API
│   │   ├── http-client.ts               # Axios/fetch wrapper con retry
│   │   ├── api-error.ts                 # Error types y handlers
│   │   └── index.ts
│   │
│   ├── 📁 lib/                          # Integraciones de terceros
│   │   ├── supabase.ts
│   │   ├── sentry.ts
│   │   ├── analytics/
│   │   │   ├── ga.ts
│   │   │   ├── gtm.ts
│   │   │   └── clarity.ts
│   │   └── recaptcha.ts
│   │
│   ├── 📁 components/                   # shadcn/ui components
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── form.tsx                 # Form components con Zod
│   │       └── ...
│   │
│   ├── 📁 types/                        # Tipos globales
│   │   ├── api.ts                       # DTOs de API
│   │   ├── common.ts                    # Tipos comunes
│   │   └── env.d.ts                     # Environment types
│   │
│   ├── 📁 config/                       # Configuración
│   │   ├── constants.ts                 # URLs, keys, limits
│   │   ├── routes.ts                    # Route paths tipados
│   │   └── query.ts                     # QueryClient config
│   │
│   ├── styles.css                       # Global styles
│   ├── router.tsx                       # Router setup
│   └── routeTree.gen.ts                 # Generated
│
├── 📁 tests/                            # Tests
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── middleware.ts                        # Edge middleware (mantener)
├── tsconfig.json
├── vite.config.ts
└── package.json
```

### 2.2 Capa API Unificada

```typescript
// services/http-client.ts
import * as Sentry from '@sentry/tanstackstart-react';

export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
  retryDelay: number;
}

export interface ApiError {
  code: string;
  message: string;
  status: number;
  details?: Record<string, unknown>;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      total: number;
    };
  };
}

const DEFAULT_CONFIG: ApiConfig = {
  baseUrl: import.meta.env.VITE_API_URL || '',
  timeout: 10000,
  retries: 3,
  retryDelay: 1000,
};

class HttpClient {
  private config: ApiConfig;

  constructor(config: Partial<ApiConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  private async fetchWithRetry<T>(
    url: string,
    options: RequestInit,
    retries = this.config.retries
  ): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const error = await this.parseError(response);
        
        // Retry on 5xx errors
        if (response.status >= 500 && retries > 0) {
          await this.delay(this.config.retryDelay);
          return this.fetchWithRetry(url, options, retries - 1);
        }

        throw error;
      }

      return response.json();
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof Error && error.name === 'AbortError') {
        throw { code: 'TIMEOUT', message: 'Request timeout', status: 408 };
      }

      // Network error - retry
      if (retries > 0 && this.isNetworkError(error)) {
        await this.delay(this.config.retryDelay * (this.config.retries - retries + 1));
        return this.fetchWithRetry(url, options, retries - 1);
      }

      Sentry.captureException(error);
      throw error;
    }
  }

  private async parseError(response: Response): Promise<ApiError> {
    try {
      const body = await response.json();
      return {
        code: body.error?.code || 'UNKNOWN',
        message: body.error?.message || response.statusText,
        status: response.status,
        details: body.error?.details,
      };
    } catch {
      return {
        code: 'PARSE_ERROR',
        message: response.statusText,
        status: response.status,
      };
    }
  }

  private isNetworkError(error: unknown): boolean {
    return error instanceof TypeError && error.message === 'Failed to fetch';
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    // Token from memory (not localStorage)
    const token = AuthStore.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  async get<T>(endpoint: string, options?: { headers?: Record<string, string> }): Promise<T> {
    return this.fetchWithRetry<T>(
      `${this.config.baseUrl}${endpoint}`,
      {
        method: 'GET',
        headers: this.getHeaders(options?.headers),
      }
    );
  }

  async post<T, B = unknown>(
    endpoint: string,
    body: B,
    options?: { 
      headers?: Record<string, string>;
      idempotencyKey?: string;
    }
  ): Promise<T> {
    const headers = this.getHeaders(options?.headers);
    
    if (options?.idempotencyKey) {
      headers['X-Idempotency-Key'] = options.idempotencyKey;
    }

    return this.fetchWithRetry<T>(
      `${this.config.baseUrl}${endpoint}`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      }
    );
  }

  async put<T, B = unknown>(endpoint: string, body: B): Promise<T> {
    return this.fetchWithRetry<T>(
      `${this.config.baseUrl}${endpoint}`,
      {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(body),
      }
    );
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.fetchWithRetry<T>(
      `${this.config.baseUrl}${endpoint}`,
      {
        method: 'DELETE',
        headers: this.getHeaders(),
      }
    );
  }
}

export const api = new HttpClient();
```

### 2.3 Configuración de TanStack Query

```typescript
// config/query.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
      onError: (error) => {
        // Global error handling
        console.error('Mutation error:', error);
      },
    },
  },
});

// Query Keys Factory
export const queryKeys = {
  // Raffles
  raffles: {
    all: ['raffles'] as const,
    lists: () => [...queryKeys.raffles.all, 'list'] as const,
    list: (filters?: { status?: string }) => [...queryKeys.raffles.lists(), filters] as const,
    details: () => [...queryKeys.raffles.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.raffles.details(), id] as const,
  },
  
  // Tickets
  tickets: {
    all: ['tickets'] as const,
    availability: (raffleId: string) => [...queryKeys.tickets.all, 'availability', raffleId] as const,
    user: (userId: string) => [...queryKeys.tickets.all, 'user', userId] as const,
  },
  
  // Orders
  orders: {
    all: ['orders'] as const,
    lists: () => [...queryKeys.orders.all, 'list'] as const,
    list: (userId: string) => [...queryKeys.orders.lists(), userId] as const,
    detail: (orderId: string) => [...queryKeys.orders.all, 'detail', orderId] as const,
  },
  
  // User
  user: {
    all: ['user'] as const,
    profile: () => [...queryKeys.user.all, 'profile'] as const,
  },
} as const;
```

### 2.4 Convenciones

#### Naming Conventions
| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Componentes | PascalCase | `RaffleCard.tsx` |
| Hooks | camelCase con `use` prefix | `useRaffles.ts` |
| Tipos/Interfaces | PascalCase | `type RaffleStatus` |
| Constantes | SCREAMING_SNAKE_CASE | `const MAX_TICKETS` |
| Archivos de barril | `index.ts` | `features/rifas/index.ts` |
| Queries | `use[Entity][Action]` | `useRaffleDetail` |
| Mutations | `use[Action][Entity]` | `usePurchaseTicket` |
| Schemas Zod | `[entity]Schema` | `loginSchema` |

#### Límites entre Features
```
✅ feature A -> shared/components
✅ feature A -> services/api
✅ feature A -> lib/analytics
❌ feature A -> feature B (no imports directos)
✅ route -> feature A (via barrel export)
```

---

## 3. ROADMAP POR FASES

### Fase 0: Baseline y Guardrails (1-2 días)

#### Objetivos
- Establecer configuraciones estrictas
- Resolver errores de TypeScript existentes
- Preparar observabilidad

#### Tareas

##### 0.1 ESLint/Prettier/TSConfig Estrictos
```bash
# Instalar dependencias adicionales
npm install -D @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-import eslint-plugin-react-hooks
```

**Archivo:** `eslint.config.js`
```javascript
import { tanstackConfig } from '@tanstack/eslint-config';
import importPlugin from 'eslint-plugin-import';

export default [
  ...tanstackConfig,
  {
    plugins: {
      import: importPlugin,
    },
    rules: {
      // TypeScript strict
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      
      // Import organization
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc' },
        },
      ],
      
      // React
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
];
```

##### 0.2 Resolver Errores TypeScript
- [ ] Corregir `MessageBox.tsx` (declarar tipos para props)
- [ ] Eliminar `strapi_.$articleId.tsx` (ruta inexistente)
- [ ] Corregir `start.server-funcs.tsx` (validator deprecado)
- [ ] Agregar tipos a `lib/auth.tsx` (user: any -> User)

##### 0.3 Error Boundary Global
**Archivo:** `src/routes/__root.tsx` (modificar)
```tsx
import { SentryErrorBoundary } from '@/components/SentryErrorBoundary';

// En RootDocument, envolver children:
<SentryErrorBoundary>
  {children}
</SentryErrorBoundary>
```

##### 0.4 Sentry con Tags
```typescript
// En router.tsx, agregar scope:
Sentry.configureScope((scope) => {
  scope.setTag('route', pathname);
  scope.setUser({ id: user?.id, email: user?.email });
});
```

##### 0.5 Limpiar Demo Routes
- [ ] Eliminar `/routes/demo/*` (9 archivos)
- [ ] Actualizar `routeTree.gen.ts`

---

### Fase 1: Router & Route Protection (2-3 días)

#### Objetivos
- Implementar guards reales con loaders
- Eliminar parpadeos de autenticación
- Mejorar estructura de rutas

#### Tareas

##### 1.1 Loader de Autenticación
**Archivo:** `src/features/auth/loader.ts`
```typescript
import { redirect } from '@tanstack/react-router';
import { queryClient, queryKeys } from '@/config/query';

export async function requireAuth() {
  const user = queryClient.getQueryData(queryKeys.user.profile());
  
  if (!user) {
    // Try to fetch user from token
    try {
      const userData = await queryClient.fetchQuery({
        queryKey: queryKeys.user.profile(),
        queryFn: () => api.get('/users/me'),
      });
      return userData;
    } catch {
      throw redirect({ to: '/login', search: { redirect: window.location.pathname } });
    }
  }
  
  return user;
}

export async function requireAdmin() {
  const user = await requireAuth();
  
  if (user.role !== 'admin' && user.role !== 'superadmin') {
    throw redirect({ to: '/', search: { error: 'unauthorized' } });
  }
  
  return user;
}

export async function redirectIfAuthenticated() {
  const user = queryClient.getQueryData(queryKeys.user.profile());
  
  if (user) {
    throw redirect({ to: '/' });
  }
  
  return null;
}
```

##### 1.2 Rutas Protegidas con Loader
**Archivo:** `src/routes/perfil.tsx` (refactor)
```typescript
import { createFileRoute } from '@tanstack/react-router';
import { requireAuth } from '@/features/auth/loader';

export const Route = createFileRoute('/perfil')({
  beforeLoad: requireAuth,
  pendingComponent: () => <ProfileSkeleton />,
  component: ProfilePage,
});
```

##### 1.3 Pending UI Consistente
**Archivo:** `src/shared/components/feedback/RouteLoading.tsx`
```tsx
export function RouteLoading() {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-400 text-sm">Cargando...</p>
      </div>
    </div>
  );
}
```

##### 1.4 404 Mejorado
- Ya existe `NotFound.tsx` ✅
- Agregar links sugeridos y search

---

### Fase 2: Data Layer (3-4 días)

#### Objetivos
- Centralizar queries y mutations
- Configurar cache correctamente
- Implementar estados UI estándar

#### Tareas

##### 2.1 Query Factory para Rifas
**Archivo:** `src/features/rifas/api/queries.ts`
```typescript
import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { queryKeys } from '@/config/query';
import { api } from '@/services/http-client';
import type { Raffle, RaffleListFilters } from '../types';

export function useRaffles(filters?: RaffleListFilters) {
  return useQuery({
    queryKey: queryKeys.raffles.list(filters),
    queryFn: () => api.get<{ data: Raffle[] }>('/api/raffles', { params: filters }),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 2, // 2 minutes for list
  });
}

export function useRaffle(id: string) {
  return useQuery({
    queryKey: queryKeys.raffles.detail(id),
    queryFn: () => api.get<{ data: Raffle }>(`/api/raffles/${id}`),
    select: (response) => response.data,
    enabled: !!id,
  });
}

// For route loaders (prefetch)
export function prefetchRaffle(id: string) {
  return queryClient.prefetchQuery({
    queryKey: queryKeys.raffles.detail(id),
    queryFn: () => api.get<{ data: Raffle }>(`/api/raffles/${id}`),
  });
}
```

##### 2.2 Mutations para Checkout
**Archivo:** `src/features/checkout/api/mutations.ts`
```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { v4 as uuidv4 } from 'uuid';
import * as Sentry from '@sentry/tanstackstart-react';
import { api } from '@/services/http-client';
import { queryKeys } from '@/config/query';
import type { CreateCheckoutRequest, CheckoutResponse } from '../types';

export function useCreateCheckout() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: CreateCheckoutRequest) => {
      const idempotencyKey = uuidv4();
      
      // Store key for retry detection
      sessionStorage.setItem(`checkout_${data.raffleId}`, idempotencyKey);
      
      Sentry.addBreadcrumb({
        category: 'checkout',
        message: 'Creating checkout session',
        data: { raffleId: data.raffleId, tickets: data.tickets },
      });
      
      return api.post<CheckoutResponse>(
        '/api/billing/checkout',
        data,
        { idempotencyKey }
      );
    },
    onSuccess: (response) => {
      // Track conversion
      gtag('event', 'begin_checkout', {
        value: response.amount,
        currency: 'USD',
        items: [{ id: response.raffleId, quantity: response.tickets }],
      });
      
      // Redirect to payment
      if (response.checkoutUrl) {
        window.location.href = response.checkoutUrl;
      }
    },
    onError: (error) => {
      Sentry.captureException(error, {
        tags: { feature: 'checkout' },
      });
    },
  });
}
```

##### 2.3 Estados UI Estándar
**Archivo:** `src/shared/components/feedback/QueryState.tsx`
```tsx
import { UseQueryResult } from '@tanstack/react-query';

interface QueryStateProps<T> {
  query: UseQueryResult<T>;
  loading?: React.ReactNode;
  error?: React.ReactNode | ((error: Error) => React.ReactNode);
  empty?: React.ReactNode;
  children: (data: T) => React.ReactNode;
}

export function QueryState<T>({
  query,
  loading = <LoadingSkeleton />,
  error = <ErrorState />,
  empty = <EmptyState />,
  children,
}: QueryStateProps<T>) {
  if (query.isLoading) return <>{loading}</>;
  
  if (query.isError) {
    return typeof error === 'function' ? error(query.error) : <>{error}</>;
  }
  
  if (!query.data || (Array.isArray(query.data) && query.data.length === 0)) {
    return <>{empty}</>;
  }
  
  return <>{children(query.data)}</>;
}
```

---

### Fase 3: Forms & Validation (2-3 días)

#### Objetivos
- Implementar Zod en todos los formularios
- Crear componentes de form reutilizables
- Mejorar feedback de errores

#### Tareas

##### 3.1 Schemas Zod
**Archivo:** `src/features/auth/schemas.ts`
```typescript
import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es requerido')
    .email('Correo inválido'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida')
    .min(6, 'Mínimo 6 caracteres'),
});

export const registerSchema = z.object({
  username: z
    .string()
    .min(3, 'Mínimo 3 caracteres')
    .max(20, 'Máximo 20 caracteres')
    .regex(/^[a-zA-Z0-9_]+$/, 'Solo letras, números y guión bajo'),
  email: z
    .string()
    .min(1, 'El correo es requerido')
    .email('Correo inválido'),
  password: z
    .string()
    .min(8, 'Mínimo 8 caracteres')
    .regex(/[A-Z]/, 'Debe incluir una mayúscula')
    .regex(/[0-9]/, 'Debe incluir un número'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
```

##### 3.2 Form con Zod + TanStack Form
**Archivo:** `src/features/auth/components/LoginForm.tsx`
```tsx
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { loginSchema, type LoginInput } from '../schemas';

export function LoginForm({ onSubmit }: { onSubmit: (data: LoginInput) => Promise<void> }) {
  const form = useForm({
    defaultValues: { email: '', password: '' } as LoginInput,
    validatorAdapter: zodValidator(),
    validators: {
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value);
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="space-y-4"
    >
      <form.Field
        name="email"
        children={(field) => (
          <div className="space-y-1">
            <label htmlFor={field.name} className="text-sm text-gray-300">
              Correo electrónico
            </label>
            <input
              id={field.name}
              type="email"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              className={cn(
                'w-full rounded bg-white/5 border p-3 text-white',
                field.state.meta.errors.length > 0
                  ? 'border-red-500'
                  : 'border-white/10'
              )}
            />
            {field.state.meta.errors.length > 0 && (
              <p className="text-red-400 text-xs">{field.state.meta.errors[0]}</p>
            )}
          </div>
        )}
      />
      
      {/* Password field similar */}
      
      <button
        type="submit"
        disabled={form.state.isSubmitting}
        className="w-full py-3 bg-amber-500 text-black font-bold rounded disabled:opacity-50"
      >
        {form.state.isSubmitting ? 'Ingresando...' : 'Ingresar'}
      </button>
    </form>
  );
}
```

---

### Fase 4: UI/Conversión (3-4 días)

#### Objetivos
- Crear componentes de alta conversión
- Mejorar accesibilidad
- Optimizar performance de UI

#### Tareas

##### 4.1 Componentes de Conversión
- [ ] `RaffleCard` con countdown, stock, CTA
- [ ] `TicketSelector` con animaciones
- [ ] `PriceDisplay` con formato consistente
- [ ] `StockIndicator` con urgencia
- [ ] `StickyCheckoutBar` para mobile

##### 4.2 Accesibilidad
```tsx
// Agregar a todos los componentes interactivos:
<button
  aria-label="Comprar ticket"
  aria-describedby="price-info"
  disabled={isLoading}
  aria-busy={isLoading}
>
  {isLoading ? <Spinner aria-hidden="true" /> : null}
  <span>{isLoading ? 'Procesando...' : 'Comprar'}</span>
</button>
```

##### 4.3 Skeleton Loading
```tsx
// src/shared/components/feedback/RaffleCardSkeleton.tsx
export function RaffleCardSkeleton() {
  return (
    <div className="animate-pulse bg-white/5 rounded-2xl p-6">
      <div className="w-full h-48 bg-white/10 rounded-xl mb-4" />
      <div className="h-6 bg-white/10 rounded w-3/4 mb-2" />
      <div className="h-4 bg-white/10 rounded w-1/2" />
    </div>
  );
}
```

---

### Fase 5: Seguridad (2-3 días)

#### Objetivos
- Migrar tokens fuera de localStorage
- Implementar rate limiting en UI
- Sanitizar contenido dinámico

#### Tareas

##### 5.1 Token Storage Seguro
**Archivo:** `src/features/auth/token-store.ts`
```typescript
// In-memory token store (not persisted)
let accessToken: string | null = null;
let refreshToken: string | null = null;

export const TokenStore = {
  getAccessToken: () => accessToken,
  
  setTokens: (access: string, refresh?: string) => {
    accessToken = access;
    if (refresh) {
      // Refresh token in httpOnly cookie (set by server)
      refreshToken = refresh;
    }
  },
  
  clearTokens: () => {
    accessToken = null;
    refreshToken = null;
  },
  
  // On app init, try to get new access token from refresh cookie
  initializeFromCookie: async () => {
    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include', // Send httpOnly cookie
      });
      
      if (response.ok) {
        const { accessToken: newToken } = await response.json();
        accessToken = newToken;
        return true;
      }
    } catch {
      // User not authenticated
    }
    return false;
  },
};
```

##### 5.2 Rate Limiting UI
```typescript
// src/shared/hooks/useThrottle.ts
import { useRef, useCallback } from 'react';

export function useThrottle<T extends (...args: unknown[]) => unknown>(
  callback: T,
  delay: number
) {
  const lastCall = useRef(0);
  
  return useCallback((...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall.current >= delay) {
      lastCall.current = now;
      return callback(...args);
    }
  }, [callback, delay]) as T;
}

// Usage in checkout
const handlePurchase = useThrottle(async () => {
  await createCheckout.mutateAsync(data);
}, 2000); // Max 1 click per 2 seconds
```

##### 5.3 Sanitización HTML
```typescript
// Para contenido dinámico (markdown, CMS)
import DOMPurify from 'dompurify';

export function SafeHTML({ html }: { html: string }) {
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
  });
  
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
```

---

### Fase 6: Testing (2-3 días)

#### Objetivos
- Cobertura mínima de flujos críticos
- Tests de integración para checkout
- Snapshot tests para componentes clave

#### Tareas

##### 6.1 Setup Vitest
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules', 'tests', '**/*.d.ts'],
    },
  },
});
```

##### 6.2 Unit Tests
```typescript
// tests/unit/features/checkout/calculateTotal.test.ts
import { describe, it, expect } from 'vitest';
import { calculateTotal, applyDiscount } from '@/features/checkout/utils';

describe('calculateTotal', () => {
  it('calculates total for single ticket', () => {
    expect(calculateTotal(1, 35)).toBe(35);
  });

  it('applies bulk discount for 10 tickets', () => {
    expect(calculateTotal(10, 35)).toBe(290); // $60 off
  });
});

describe('applyDiscount', () => {
  it('returns correct discount percentage', () => {
    expect(applyDiscount(10)).toEqual({ discount: 60, percentage: 17 });
  });
});
```

##### 6.3 Integration Tests
```typescript
// tests/integration/checkout.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CheckoutPage } from '@/routes/checkout/$sorteoId';

const mockRaffle = {
  id: '1',
  title: 'Test Raffle',
  price: 35,
};

describe('Checkout Flow', () => {
  it('displays order summary correctly', async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <CheckoutPage raffleId="1" />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Test Raffle')).toBeInTheDocument();
      expect(screen.getByText('$35.00')).toBeInTheDocument();
    });
  });

  it('submits checkout and redirects to Stripe', async () => {
    const user = userEvent.setup();
    
    render(<CheckoutPage raffleId="1" />);
    
    await user.click(screen.getByRole('button', { name: /pagar/i }));
    
    await waitFor(() => {
      expect(window.location.href).toContain('stripe.com');
    });
  });
});
```

---

## 4. CHECKLIST DE REFACTOR

### Pre-Commit Checklist
- [ ] `npm run typecheck` pasa sin errores
- [ ] `npm run lint` pasa sin warnings
- [ ] `npm run format:check` Ok
- [ ] `npm run test` pasa
- [ ] No hay `console.log` en código (excepto dev)
- [ ] No hay `any` types sin justificación
- [ ] Imports ordenados

### PR Checklist
- [ ] Compila en local y CI
- [ ] Tests actualizados/agregados si toca lógica
- [ ] No rompe rutas existentes (probado manualmente)
- [ ] Bundle size no aumenta >5% sin justificación
- [ ] Sentry tags actualizados si es ruta nueva
- [ ] Documentación actualizada si cambia API

### Deploy Checklist
- [ ] Variables de entorno verificadas
- [ ] Sentry release tag configurado
- [ ] Feature flags revisados
- [ ] Smoke test en preview
- [ ] Analytics verificados

---

## 5. MÉTRICAS RECOMENDADAS

### 5.1 Métricas de Conversión

| Métrica | Evento GA4 | Target |
|---------|------------|--------|
| Tasa de conversión | `purchase / page_view` | >3% |
| Abandono checkout | `begin_checkout - purchase` | <50% |
| Tiempo en checkout | `checkout_duration` | <2 min |
| Tickets por compra | `avg_tickets_per_order` | >2 |
| Valor promedio | `avg_order_value` | >$50 |

### 5.2 Métricas de Performance

| Métrica | Web Vital | Target |
|---------|-----------|--------|
| LCP | Largest Contentful Paint | <2.5s |
| CLS | Cumulative Layout Shift | <0.1 |
| INP | Interaction to Next Paint | <200ms |
| FCP | First Contentful Paint | <1.8s |
| TTFB | Time to First Byte | <800ms |

### 5.3 Métricas de Errores

| Métrica | Sentry | Alerta |
|---------|--------|--------|
| Error rate | `error_count / request_count` | >1% |
| Checkout errors | Tag: `feature:checkout` | Any |
| Auth failures | Tag: `feature:auth` | >10/hour |
| API timeouts | `error.code:TIMEOUT` | >5% |

### 5.4 Dashboard Recomendado

```
┌─────────────────────────────────────────────────────────────┐
│                    RIFAS LA FAVORITA - DASHBOARD            │
├─────────────────────────────────────────────────────────────┤
│  Conversión Hoy    │  Checkout Abandonado  │  Error Rate   │
│      2.8%          │        45%            │     0.3%      │
│  ▲ +0.5% vs ayer   │  ▼ -5% vs ayer        │  ✓ OK         │
├─────────────────────────────────────────────────────────────┤
│  Web Vitals (P75)                                           │
│  LCP: 2.1s ✓  │  CLS: 0.05 ✓  │  INP: 150ms ✓              │
├─────────────────────────────────────────────────────────────┤
│  Errores Últimas 24h                                        │
│  - Checkout: 3 (todos resueltos automáticamente)            │
│  - API 5xx: 12 (reintentos exitosos)                        │
│  - Auth: 45 (intentos fallidos normales)                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 📅 TIMELINE ESTIMADO

| Fase | Duración | Esfuerzo | Prioridad |
|------|----------|----------|-----------|
| Fase 0: Baseline | 1-2 días | Bajo | 🔴 P0 |
| Fase 1: Router | 2-3 días | Medio | 🔴 P0 |
| Fase 2: Data Layer | 3-4 días | Alto | 🔴 P0 |
| Fase 3: Forms | 2-3 días | Medio | 🟠 P1 |
| Fase 4: UI/UX | 3-4 días | Alto | 🟠 P1 |
| Fase 5: Seguridad | 2-3 días | Medio | 🔴 P0 |
| Fase 6: Testing | 2-3 días | Medio | 🟡 P2 |

**Total estimado:** 15-22 días de desarrollo

---

## 🚀 PRÓXIMOS PASOS

1. **Revisar y aprobar** este plan con el equipo
2. **Crear issues/tickets** para cada tarea de Fase 0
3. **Establecer branch strategy** (feature branches → develop → main)
4. **Configurar CI/CD** con checks obligatorios
5. **Comenzar Fase 0** inmediatamente

---

> **Nota:** Este documento es un living document. Actualizar conforme se completen las fases.
