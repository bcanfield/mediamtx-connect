# syntax=docker/dockerfile:1

# Build stages run on the builder's own arch: their output is plain JS, so the
# arm64 image needn't install and build under QEMU. Only `runner` is per-arch.
FROM --platform=$BUILDPLATFORM node:24-bookworm-slim AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable

# Prune the monorepo to just what web + api need (out/json = manifests only,
# out/full = source), so installs cache independently of source changes.
FROM base AS pruner
WORKDIR /repo
COPY . .
# Same turbo the lockfile pins, so the image prunes with what CI tested and
# Renovate's catalog bump moves both.
RUN TURBO_VERSION=$(sed -n '/^    turbo:$/{n;n;s/^ *version: //p;q;}' pnpm-lock.yaml) \
  && test -n "$TURBO_VERSION" \
  && pnpm dlx "turbo@$TURBO_VERSION" prune @connect/api @connect/web --docker

FROM base AS builder
WORKDIR /repo
COPY --from=pruner /repo/out/json/ .
# hardlinks can't cross the build boundary; a BuildKit cache mount persists the pnpm store
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
COPY --from=pruner /repo/out/full/ .
RUN pnpm turbo build
# hand the SPA build to Hono's serveStatic root
RUN cp -r apps/web/dist apps/api/public
# --legacy: without it, deploy may symlink deps into the store, which the
# runtime image doesn't have (pnpm #9883). Alternative: inject-workspace-packages.
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm --filter @connect/api deploy --legacy --prod /prod/api

# Alpine, not distroless or Debian: the app shells out to ffmpeg for snapshots
# and thumbnails, and Alpine's ffmpeg package is ~165 MB where Debian's pulls in
# ~590 MB of GPU and desktop libraries (docs/ARCHITECTURE.md § Packaging).
# npm, corepack and yarn go too: nothing runs them at runtime.
FROM node:24-alpine AS runner
RUN apk add --no-cache ffmpeg \
  && rm -rf /usr/local/lib/node_modules /opt/yarn-* \
    /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
    /usr/local/bin/yarn /usr/local/bin/yarnpkg
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /prod/api /app
# mount points for the MediaMTX recordings/screenshots shares and app data
RUN mkdir -p /recordings /screenshots /data \
  && chown node:node /recordings /screenshots /data
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://localhost:3000/api/health').then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "dist/server.mjs"]
