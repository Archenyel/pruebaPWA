# pruebaPWA

**PWA de ejemplo con React, SSR, CSR y acceso a cámara**

## Características

- Renderizado híbrido: SSR (Server Side Rendering) + CSR (Client Side Rendering)
- Progressive Web App (PWA): instalable, offline y con manifest
- Acceso a la cámara del dispositivo desde el navegador
- Recomendaciones de películas cargadas por API (CSR)
- Estilos modernos y responsivos

## Instalación

```sh
npm install
```

## Desarrollo

```sh
npm run dev
```
Accede a [http://localhost:5173](http://localhost:5173) para desarrollo.

## Producción SSR

```sh
node server.js
```
Accede a [http://localhost:4000](http://localhost:4000) para ver la app con SSR y PWA.

## Uso de la cámara

Haz clic en “Activar cámara” para acceder al video en vivo desde tu dispositivo.

## PWA

- Instala la app desde el navegador (botón “Instalar”)
- Funciona offline gracias al Service Worker
# pruebaPWA