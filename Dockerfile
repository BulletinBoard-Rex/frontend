FROM nginx:alpine

# Overridden at build time (see fly.toml [build.args]) to point at the
# deployed backend. Falls back to the local dev backend if unset.
ARG API_BASE_URL=http://localhost:8080

COPY vanilla/ /usr/share/nginx/html/
RUN printf "window.API_BASE_URL = '%s';\n" "$API_BASE_URL" > /usr/share/nginx/html/config.js

EXPOSE 80
