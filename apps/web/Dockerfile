# ==============================================================================
# Dockerfile para Rifas La Favorita (Web)
# Optimizado para Easypanel / Docker Deployment
# ==============================================================================

# Etapa 1: Construcción
FROM node:20-alpine AS builder

# Establecer directorio de trabajo
WORKDIR /app

# Instalar dependencias requeridas para compilación (si hay binarios nativos)
RUN apk add --no-cache libc6-compat

# Copiar archivos de dependencias
COPY package.json package-lock.json ./

# Instalar dependencias
RUN npm ci

# Copiar el código fuente
COPY . .

# Argumentos de construcción (Build Args) para inyectar variables en tiempo de compilación si es necesario
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_FRONTEND_URL
ARG VITE_API_URL
ARG VITE_STRAPI_URL

# Construir la aplicación
# Nota: Usamos 'npx vite build' directamente para evitar el comando 'copy' de Windows del package.json
RUN npx vite build

# Copiar manualmente el archivo de instrumentación (Sentry) al directorio de salida
RUN cp instrument.server.mjs .output/server/instrument.server.mjs || echo "Warning: instrument.server.mjs not found, skipping"

# Etapa 2: Imagen de Producción
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Crear usuario no-root para seguridad
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 reactjs

# Copiar artefactos de la etapa de construcción
COPY --from=builder --chown=reactjs:nodejs /app/.output ./.output
COPY --from=builder --chown=reactjs:nodejs /app/package.json ./package.json
COPY --from=builder --chown=reactjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=reactjs:nodejs /app/public ./public
# Copiar el archivo de instrumentación si es necesario en runtime fuera de .output (depende de cómo se importa)
COPY --from=builder --chown=reactjs:nodejs /app/instrument.server.mjs ./instrument.server.mjs

USER reactjs

# Exponer el puerto
EXPOSE 3000

# Variables de entorno por defecto
ENV PORT=3000
ENV HOST=0.0.0.0

# Comando de inicio
# Replicamos el comando 'start' pero asegurando rutas Linux
CMD ["node", "--import", "./.output/server/instrument.server.mjs", ".output/server/index.mjs"]
