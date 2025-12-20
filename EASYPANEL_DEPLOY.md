# Guía de Despliegue en Easypanel

Esta guía te permitirá desplegar **Rifas La Favorita** en tu servidor con Easypanel en cuestión de minutos.

## Prerrequisitos
1.  Tener el servidor Ubuntu configurado (ya tienes el script `setup-venezuela.sh`).
2.  Tener Easypanel instalado (si no, el siguiente script lo hará).
3.  Tener acceso a tu dominio `www.lafavoritarifas.com`.

## Paso 1: Instalar Easypanel (Si no lo tienes)

Ejecuta este comando en tu servidor para instalar Easypanel (motor Docker):

```bash
curl -sSL https://get.easypanel.io | sh
```

Una vez instalado, accede a `http://TU_IP_SERVIDOR:3000` y crea tu usuario administrador.

## Paso 2: Crear el Proyecto

1.  En Easypanel, crea un nuevo **Project** llamado `Rifas La Favorita`.
2.  Haz clic en **Service** > **App**.

## Paso 3: Configurar la Aplicación Web

Configura el servicio con los siguientes datos:

### General
- **Service Name**: `web`
- **Source**:
    - Si usas GitHub: Conecta tu repositorio y selecciona la carpeta `apps/web`.
    - Si usas Docker Image: Puedes construir la imagen localmente y subirla, pero Easypanel prefiere GitHub.
    - **Recomendación**: Usa GitHub. Selecciona tu repositorio, rama `main`, y en **Build Context** o **Docker Code Path** pon `/apps/web` (o donde esté el Dockerfile).
    - **DockerfilePath**: `Dockerfile` (Ya que lo pusimos dentro de `apps/web`).

### Build (Compilación)
Easypanel detectará automáticamente el Dockerfile.

### Environment (Variables de Entorno)
Copia y pega las claves de producción. ¡NO uses las locales!

```env
NODE_ENV=production
VITE_SUPABASE_URL=tu_url_supabase_prod
VITE_SUPABASE_ANON_KEY=tu_key_prod
VITE_FRONTEND_URL=https://www.lafavoritarifas.com
VITE_API_URL=https://api.lafavoritarifas.com
```

### Domains (Dominios)
- **Domain**: `www.lafavoritarifas.com`
- **Port**: `3000` (El Dockerfile expone e inicia en el 3000).
- Activa **HTTPS** (Easypanel gestiona el SSL automáticamente).

## Paso 4: Desplegar

1.  Haz clic en **Deploy**.
2.  Verifica los logs. Deberías ver: `Server started on port 3000`.

---

## Solución de Problemas Comunes

### Error de Memoria (OOM Kill)
Si el despliegue falla en la compilación:
1.  Asegúrate de haber corrido `setup-venezuela.sh` para activar la **Swap de 4GB**.
2.  En Easypanel, ve a **Resources** y asigna al menos `1GB` de RAM y **CPU ilimitado** durante el build.

### Error de "File not found"
Verifica que el `Build Context` en Easypanel esté apuntando a la carpeta correcta (`apps/web` si el Dockerfile está ahí, o raíz si el Dockerfile asume rutas desde la raíz).
*Dado nuestro Dockerfile, configúralo para ejecutar el contexto en `apps/web`.*
