# syntax=docker/dockerfile:1.7

# ---------- Etapa 1: compilar el sitio con Astro ----------
FROM node:24-slim AS build
ENV ASTRO_TELEMETRY_DISABLED=1
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
# Clave del formulario de demo: llega desde el .env por compose.yml
ARG PUBLIC_WEB3FORMS_KEY
# Astro guarda aquí las capturas ya convertidas: solo se procesan las nuevas o modificadas
RUN --mount=type=cache,id=allenflow-web-astro,target=/app/node_modules/.astro \
    PUBLIC_WEB3FORMS_KEY="$PUBLIC_WEB3FORMS_KEY" npm run build

# ---------- Etapa 2: servir los archivos con Caddy ----------
FROM caddy:2-alpine
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
USER 1000:1000
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO /dev/null http://127.0.0.1:8080/ || exit 1
