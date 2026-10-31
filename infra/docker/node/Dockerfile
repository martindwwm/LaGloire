FROM node:20-alpine AS node_dev

RUN apk add --no-cache bash git su-exec

COPY infra/docker/node/scripts/docker-entrypoint.sh /usr/local/bin/docker-entrypoint
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint && chmod +x /usr/local/bin/docker-entrypoint

WORKDIR /app

EXPOSE 5173

ENTRYPOINT [ "docker-entrypoint" ]
CMD [ "npm", "run", "dev", "--", "--host", "0.0.0.0" ]


# BUILD PROD
FROM node:20-alpine AS node_build

WORKDIR /app

COPY app/frontend/package.json ./

RUN npm install --no-audit --no-fund

COPY app/frontend/ ./

# Arguments de build pour les variables d'env Vite
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build


# Étape 3 : SORTIE PROD (image minimale avec juste le dist)
FROM alpine:3.20 AS node_prod

# Copier les fichiers buildés dans une image propre
COPY --from=node_build /app/dist /var/www/frontend

# Cette étape sert de "sidecar" pour remplir le volume frontend_build.
# Elle copie simplement les fichiers dist puis se termine.
CMD ["echo", "Frontend build copied to /var/www/frontend"]