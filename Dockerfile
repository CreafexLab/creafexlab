FROM node:26.15.1-trixie-slim@sha256:4c639e467eb49f2898bf18c790355d70dbc50d4b179af2370e202e30e57d96bf AS builder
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
FROM gcr.io/distroless/nodejs26-debian13:nonroot@sha256:1999add58ac3e8267655ac284abb7a518edd4bc39c2d41fa77beb50844421661
COPY --from=nginx /usr/sbin/nginx /usr/sbin/nginx
COPY --from=nginx /runtime/lib/ /usr/lib/
COPY --from=nginx /etc/nginx/mime.types /etc/nginx/mime.types
COPY --from=nginx /site.conf /etc/nginx/site.conf
COPY runtime.conf /etc/nginx/nginx.conf
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=5s --start-period=90s --retries=5 CMD ["/nodejs/bin/node", "-e", "fetch('http://127.0.0.1:80/',{redirect:'manual'}).then(r=>process.exit(r.status>=200&&r.status<400?0:1),()=>process.exit(1))"]
ENTRYPOINT ["/usr/sbin/nginx", "-e", "/dev/stderr", "-g", "daemon off;"]
