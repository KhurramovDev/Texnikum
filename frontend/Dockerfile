# ══════════════════════════════════════════════════════════════════════
#  STAGE 1 — Build (Node 20 Alpine)
# ══════════════════════════════════════════════════════════════════════
FROM node:20-alpine AS builder

WORKDIR /app

# Dependency caching layer
COPY package.json package-lock.json ./
RUN npm ci --silent

# Copy source & build
COPY . .

# VITE_API_BASE_URL passed at build time via docker-compose build args
# Nginx will proxy /api/* → backend, so we use relative path
ARG VITE_API_BASE_URL=/api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN npm run build

# ══════════════════════════════════════════════════════════════════════
#  STAGE 2 — Serve (Nginx Alpine ~25 MB)
# ══════════════════════════════════════════════════════════════════════
FROM nginx:1.27-alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy our nginx config
COPY nginx.conf /etc/nginx/conf.d/app.conf

# Copy built React app
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
