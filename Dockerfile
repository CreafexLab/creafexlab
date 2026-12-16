FROM node:26.14.0-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389 AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .
RUN node .yarn/releases/yarn-4.9.1.cjs install --immutable && node .yarn/releases/yarn-4.9.1.cjs build

# Copy the Nginx server, its linked libraries and configuration only.
FROM debian:trixie-slim AS nginx
RUN apt-get update && apt-get install -y --no-install-recommends nginx gettext-base \
 && mkdir -p /runtime/lib \
 && ldd /usr/sbin/nginx | awk '$2 == "=>" && $3 ~ /^\// && $1 !~ /^(libc|libm|libpthread|libdl)\.so/ {print $3}' | xargs cp -L -t /runtime/lib/
COPY site.conf /site.conf
FROM gcr.io/distroless/nodejs22-debian13:nonroot@sha256:985b7a195968208e02e7af9713e0941b395b71a0cc861f218991076a73a28533
COPY --from=nginx /usr/sbin/nginx /usr/sbin/nginx
COPY --from=nginx /runtime/lib/ /usr/lib/
COPY --from=nginx /etc/nginx/mime.types /etc/nginx/mime.types
COPY --from=nginx /site.conf /etc/nginx/site.conf
COPY runtime.conf /etc/nginx/nginx.conf
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=5s --start-period=90s --retries=5 CMD ["/nodejs/bin/node", "-e", "fetch('http://127.0.0.1:80/',{redirect:'manual'}).then(r=>process.exit(r.status>=200&&r.status<400?0:1),()=>process.exit(1))"]
ENTRYPOINT ["/usr/sbin/nginx", "-e", "/dev/stderr", "-g", "daemon off;"]
