# Build from the repository root:  docker build -f site/Dockerfile -t zipcraft-site .
FROM nginx:1.29-alpine

LABEL org.opencontainers.image.title="ZipCraft website" \
      org.opencontainers.image.description="zipcraft.app: landing page and downloads for ZipCraft" \
      org.opencontainers.image.source="https://github.com/majorhavoc257/zipcraft-releases"

RUN rm -f /etc/nginx/conf.d/default.conf
COPY site/nginx.conf /etc/nginx/conf.d/zipcraft.conf
COPY site/public/ /usr/share/nginx/html/
COPY docs/icon.png docs/screenshot-browse.png docs/screenshot-menu.png /usr/share/nginx/html/img/

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null || exit 1
