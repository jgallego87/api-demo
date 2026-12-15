# api-demo

Servicio HTTP mínimo para demostrar el consumo de `jgallego87/ci-central`. El pipeline de este repositorio no contiene pasos de build: delega todo el trabajo de CI al workflow reutilizable.

## Ejecución local

```sh
npm ci
npm start
```

La API responde JSON en `/` y en `/health`. El Dockerfile usa dos etapas. La imagen final contiene Node.js, el manifiesto de la app, el código y las dependencias de producción si las hubiera.

## Gatekeeper Trivy

Para demostrar el bloqueo, cambiar temporalmente la línea `FROM node:22-alpine AS production` del Dockerfile a `FROM node:14-alpine AS production` y comentar también el `RUN` que elimina npm en la etapa productiva. Así Trivy inspecciona las dependencias antiguas incluidas con esa base. Enviar el cambio a `main` y revisar la ejecución: debe detenerse en `Block images with critical vulnerabilities`, antes del login/publicación. Luego restaurar la base Node 22 y el paso que elimina npm, y hacer push para dejar `main` segura. La ejecución fallida permanece en el historial de Actions.

## GHCR

El workflow llamador concede `packages: write` a `GITHUB_TOKEN` y lo pasa a la plantilla central. El escaneo corre antes de iniciar sesión en GHCR. Al aprobar, se publica `ghcr.io/jgallego87/api-demo:sha-<commit>` y, en `main`, también `:latest`.
