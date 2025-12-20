# ==============================================================================
# Dockerfile para Rifas La Favorita (Web Workspace)
# Estrategia: Monorepo Root Context
# ==============================================================================

# Etapa 1: Builder
FROM node:20-alpine AS builder

# Establecer directorio de trabajo en la raíz
WORKDIR /app

# Copiar TODO el código (Contexto debe ser la raíz del repo)
COPY . .

# Instalar dependencias
# Usamos --force para asegurar que se instalen incluso si hay conflictos de peer deps
RUN npm ci --force

# Argumentos de construcción
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_FRONTEND_URL
ARG VITE_API_URL
ARG VITE_STRAPI_URL

# Construir SOLO el workspace web
# El nombre "rifas-la-favorita-web" debe coincidir con package.json > name
RUN npm run build --workspace=rifas-la-favorita-web

# Copiar manualmente el archivo de instrumentación Sentry (Reemplaza el 'copy' de Windows)
# Aseguramos que el directorio exista
RUN mkdir -p apps/web/.output/server
RUN cp apps/web/instrument.server.mjs apps/web/.output/server/instrument.server.mjs || echo "Warning: instrument.server.mjs not found"

# Etapa 2: Runner
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Crear usuario
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 reactjs

# Copiar dependencias de producción (node_modules del root)
COPY --from=builder --chown=reactjs:nodejs /app/node_modules ./node_modules

# Copiar carpeta del proyecto web construida
COPY --from=builder --chown=reactjs:nodejs /app/apps/web/.output ./apps/web/.output
COPY --from=builder --chown=reactjs:nodejs /app/apps/web/package.json ./apps/web/package.json

# Copiar archivo de instrumentación base para referencia si es necesario
COPY --from=builder --chown=reactjs:nodejs /app/instrument.server.mjs ./instrument.server.mjs

USER reactjs

# Exponer puerto
EXPOSE 3000

ENV PORT=3000
ENV HOST=0.0.0.0

# Iniciar la aplicación apuntando al output compilado
# Ajustamos la ruta al index.mjs dentro de apps/web/.output
CMD ["node", "--import", "./instrument.server.mjs", "apps/web/.output/server/index.mjs"]
