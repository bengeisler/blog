# The one place that pins the Hugo version, for local preview and CI alike.
FROM ghcr.io/gohugoio/hugo:v0.172.4 AS hugo

# Local preview with drafts and live reload. See compose.yaml.
FROM hugo AS dev
EXPOSE 1313
ENTRYPOINT ["hugo", "server", "--bind", "0.0.0.0", "--buildDrafts", "--buildFuture", "--noBuildLock", "--renderToMemory", "--poll", "700ms"]

# Build the site.
FROM hugo AS build
ARG BASE_URL=https://bengeisler.de/
COPY . .
RUN hugo build --minify --panicOnWarning --noBuildLock --destination /tmp/public --baseURL "$BASE_URL"

# Only the generated files: docker build --output public .
FROM scratch AS site
COPY --from=build /tmp/public /
