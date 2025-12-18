# Guía de Integración de Instagram (Meta Graph API)

Este documento detalla los pasos operativos para obtener las credenciales necesarias para mostrar el feed de Instagram en la web de **Rifas La Favorita**.

## 1. Requisitos Previos

1.  **Cuenta de Instagram Profesional**: La cuenta debe ser "Business" o "Creator" (no personal).
2.  **Página de Facebook**: Debes tener una Fanpage de Facebook conectada a la cuenta de Instagram.
3.  **Cuenta de Meta for Developers**: Regístrate en [developers.facebook.com](https://developers.facebook.com/).

## 2. Crear la App en Meta

1.  Ve a `My Apps` > `Create App`.
2.  Selecciona **"Other"** (Otro) > **Next**.
3.  Selecciona el tipo de app **"Business"** (Empresa).
4.  Llénala con el nombre: `La Favorita Web` y tu correo de contacto.
5.  Una vez creada, en el panel lateral busca **"Add Product"** y selecciona **"Instagram Basic Display"** (o "Instagram Graph API" si necesitas métricas avanzadas, pero para solo mostrar fotos, Basic Display es más simple, aunque a menudo se recomienda Graph API para empresas).
    - _Recomendación web moderna_: Usa **Instagram Graph API** (dentro del producto "Instagram" general) para mayor estabilidad a largo plazo.

## 3. Configurar y Obtener Token (Método Rápido)

Para obtener un token rápidamente sin crear un login público:

1.  En tu App, ve a **Tools** > **Graph API Explorer**.
2.  En "Application", selecciona tu App recién creada.
3.  En "User or Page", selecciona "User Token".
4.  Añade los **Permissions** necesarios:
    - `instagram_basic`
    - `instagram_content_publish` (opcional)
    - `pages_show_list`
    - `pages_read_engagement`
5.  Haz clic en **"Generate Access Token"**.
6.  Te pedirá login con Facebook. Acepta y selecciona la Fanpage vinculada a la cuenta de Instagram.

### Probando la conexión

En el mismo Explorer cambia el método a `GET` y usa este path:
`me/accounts` -> Esto te dará el ID de tu página.
Luego usa `PAGE_ID?fields=instagram_business_account` -> Esto te dará el `IG_BUSINESS_ID`.

Finalmente, trae los medios:
`IG_BUSINESS_ID/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp`

## 4. Obtener Token de Larga Duración (Long-Lived Token)

El token generado arriba dura solo 1 hora. Debes canjearlo por uno de 60 días.

Haz una petición GET a:

```
https://graph.facebook.com/v19.0/oauth/access_token?
    grant_type=fb_exchange_token&
    client_id={APP-ID}&
    client_secret={APP-SECRET}&
    fb_exchange_token={SHORT-LIVED-TOKEN}
```

El resultado (`access_token`) es el que usarás en producción.

## 5. Implementación en Producción

1.  Copia el Token de Larga Duración.
2.  En el servidor (o en las variables de entorno locales para pruebas), guárdalo en `.env`:
    ```bash
    VITE_INSTAGRAM_TOKEN=tu_token_largo_aqui
    VITE_USE_MOCK_INSTAGRAM=false
    ```
3.  El servicio `InstagramService.ts` detectará el token y comenzará a servir datos reales.

## 6. Renovación Automática

Los tokens de larga duración caducan a los 60 días. Para renovarlos automáticamente sin intervención manual, se debe implementar un CRON Job en el backend (Strapi) que llame al endpoint de refresco:
`GET https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token={current_token}`
Y actualice la base de datos o variable de entorno.
