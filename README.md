# api-demo

Servicio HTTP mínimo para demostrar el consumo de `jgallego87/ci-central`. El pipeline de este repositorio no contiene pasos de build: delega todo el trabajo de CI al workflow reutilizable.

## Ejecución local

```sh
npm ci
npm start
```

La API responde JSON en `/` y en `/health`. El Dockerfile usa dos etapas. La imagen final contiene Node.js, el manifiesto de la app, el código y las dependencias de producción si las hubiera.

## Gatekeeper Trivy

Para demostrar el bloqueo con la base de vulnerabilidades vigente, cambiar temporalmente la etapa productiva a `FROM node:14-alpine AS production`. Agregar al final de la etapa `build` `RUN npm install --no-save --ignore-scripts --no-audit --no-fund cross-spawn@7.0.6` y copiar sus paquetes a la etapa productiva con `COPY --from=build /app/node_modules /app/node_modules`. Enviar el cambio a `main`: Trivy debe detenerse en `Block images with critical vulnerabilities` y no publicar la imagen. Luego restaurar el Dockerfile original y hacer push para dejar `main` segura. La ejecución fallida queda en Actions.

## GHCR

El workflow llamador concede `packages: write` a `GITHUB_TOKEN` y lo pasa a la plantilla central. El escaneo corre antes de iniciar sesión en GHCR. Al aprobar, se publica `ghcr.io/jgallego87/api-demo:sha-<commit>` y, en `main`, también `:latest`.
