# Configuración del Backend Strapi para Sorteos

Para que la sección de "Sorteos" funcione correctamente, necesitas crear un **Content Type** en Strapi con la siguiente estructura:

## 1. Crear Collection Type

1.  Ve al Panel Administrativo de Strapi (`http://localhost:1337/admin`).
2.  Ve a **Content-Type Builder**.
3.  Crea un nuevo **Collection Type** llamado `Sorteo` (API ID: `sorteo` -> plural `sorteos`). _Nota: El API ID debe coincidir con lo que usamos en el código: `sorteos`._

## 2. Añadir Campos (Fields)

Añade los siguientes campos exactos:

| Nombre del Campo | Tipo de Dato             | Configuración                              |
| :--------------- | :----------------------- | :----------------------------------------- |
| `titulo`         | **Short Text**           | Required                                   |
| `fecha_sorteo`   | **Date** (o DateTime)    | Required                                   |
| `premio`         | **Short Text**           | Required (ej: "Toyota Fortuner + $1000")   |
| `precio_ticket`  | **Short Text**           | Required (ej: "$20")                       |
| `estado`         | **Enumeration**          | Valores: `ACTIVE`, `CLOSED`, `COMING_SOON` |
| `imagen`         | **Media** (Single media) | Required (Images only)                     |

## 3. Permisos Públicos

1.  Ve a **Settings** > **Users & Permissions Plugin** > **Roles**.
2.  Selecciona el rol **Public**.
3.  En la sección **Sorteo**, marca la casilla **find** y **findOne**.
4.  Guarda los cambios.

## 4. Crear Contenido

1.  Ve al **Content Manager**.
2.  Crea algunos sorteos de prueba.
3.  Asegúrate de subirlos y publicarlos (**Publish**).

¡Listo! La aplicación web leerá automáticamente estos datos.
