# Rifas La Favorita - Plataforma Digital

Este monorepo contiene todo el código fuente de la plataforma digital de **Rifas La Favorita**.

## Estructura del Proyecto

- **`apps/web`**: Aplicación Frontend desarrollada con React, TanStack Start y Tailwind CSS v4.
- **`apps/api`**: Backend CMS desarrollado con Strapi v5.

## Requisitos Previos

- Node.js v20+
- NPM v10+
- Git

## Instalación

Instala todas las dependencias del proyecto desde la raíz:

```bash
npm install
```

## Desarrollo

Puedes ejecutar ambos entornos simultáneamente (requiere configurar `concurrently` o ejecutarlos en terminales separadas):

```bash
# Iniciar Frontend
npm run dev:web

# Iniciar Backend
npm run dev:api
```

## Variables de Entorno

Asegúrate de configurar los archivos `.env` en cada aplicación (`apps/web/.env` y `apps/api/.env`) basándote en los archivos `.env.example` proporcionados.
