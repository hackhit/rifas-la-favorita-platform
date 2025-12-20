# Guía de Despliegue - Rifas La Favorita (Producción)

Sigue estos pasos EXACTOS para desplegar en Easypanel sin errores.

## 1. Configuración del Proyecto en Easypanel

1.  Crea un **Project** llamado `Rifas La Favorita`.
2.  Crea un servicio tipo **App** llamado `web`.

## 2. Configuración del Repositorio (Source)

Es CRUCIAL configurar esto bien para que Docker encuentre todos los archivos del monorepo.

- **Git Repository**: `hackhit/rifas-la-favorita-platform`
- **Branch**: `master` (o la rama que uses)
- **Base Directory / Context**: `./` (IMPORTANTE: La raíz, déjalo vacío o pon ./ o /)
- **Docker Code Path** / **Dockerfile Path**: `apps/web/Dockerfile`

> **Nota**: Al poner el contexto en la raíz (`./`), Docker tiene acceso al `package-lock.json` principal, solucionando los errores de dependencias.

## 3. Variables de Entorno (Environment)

Pega esto en la pestaña **Environment**:

```env
NODE_ENV=production
PORT=3000
# Tus llaves de Supabase Y OTRAS (Cópialas de tu archivo local .env)
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_FRONTEND_URL=https://www.lafavoritarifas.com
VITE_API_URL=https://api.lafavoritarifas.com
```

## 4. Dominios

- Agrega tu dominio: `www.lafavoritarifas.com`
- Puerto: `3000`

## 5. Deploy

Dale al botón **Deploy**.

---

## Troubleshooting

### El deploy falla con "strapi not found" o similar
Verifica que en el `Build Context` (Base Directory) hayas puesto la Raíz (`/` o `./`), NO `apps/web`.

### El deploy falla con "copy command not found"
Ya hemos arreglado esto en el código eliminando el comando de Windows `copy` y usando `cp` dentro de Docker. Asegúrate de haber subido los últimos cambios.
