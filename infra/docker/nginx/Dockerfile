FROM nginx:1.27-alpine

RUN rm /etc/nginx/conf.d/default.conf

COPY infra/docker/nginx/conf/nginx.conf /etc/nginx/nginx.conf
COPY infra/docker/nginx/conf/default.conf /etc/nginx/conf.d/default.conf

HEALTHCHECK --interval=30s --timeout=30s --start-period=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1/health || exit 1

EXPOSE 80
