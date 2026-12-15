# api-demo

Servicio HTTP mínimo para demostrar el consumo de `jgallego87/ci-central`. El pipeline de este repositorio no contiene pasos de build: delega todo el trabajo de CI al workflow reutilizable.

## Ejecución local

```sh
npm ci
npm start
```

La API responde JSON en `/` y en `/health`. El Dockerfile usa dos etapas y deja solo Node.js, dependencias de producción y el código de la API en la imagen final.

## Gatekeeper Trivy

Para demostrar el bloqueo, cambiar temporalmente ambas líneas `FROM node:22-alpine` del Dockerfile a `FROM node:14-alpine`, enviar el cambio a `main` y revisar la ejecución de Actions. El workflow debe detenerse en `Block images with critical vulnerabilities`; el paso de login/publicación queda después del escaneo y no se ejecuta. Luego restaurar `node:22-alpine` y hacer push para dejar la rama principal segura. La ejecución fallida permanece en el historial de Actions.

## GHCR

El workflow llamador concede `packages: write` a `GITHUB_TOKEN` y lo pasa a la plantilla central. El escaneo corre antes de iniciar sesión en GHCR. Al aprobar, se publica `ghcr.io/jgallego87/api-demo:sha-<commit>` y, en `main`, también `:latest`.
