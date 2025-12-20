# ==============================================================================
# Dockerfile para Rifas La Favorita (Solo Web)
# ==============================================================================

# Etapa 1: Builder
FROM node:20-alpine AS builder

# Establecer directorio de trabajo en la raíz
WORKDIR /app

# Copiar TODO el código
COPY . .

# Instalar dependencias
RUN npm ci --force

# Argumentos de construcción
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_FRONTEND_URL
ARG VITE_API_URL

# Construir el workspace web
RUN npm run build --workspace=rifas-la-favorita-web

# Copiar manualmente el archivo de instrumentación Sentry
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

# Iniciar la aplicación usando el script del package.json para manejar correctamente las rutas
# Esto asegura que el CWD sea apps/web y encuentre .output/server/index.js
CMD ["npm", "run", "start", "--workspace=rifas-la-favorita-web"]
