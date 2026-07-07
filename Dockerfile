# ─────────────────────────────────────────────────────────────
# Alvarez Webworks — production image (Coolify: "Dockerfile" build pack)
#
# Why this exists: the server's nixpacks release tops out at Node 22.11,
# but pnpm 11 (pinned via packageManager) requires Node >= 22.14 — its
# corepack shim crashes with ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING on
# older Nodes. This Dockerfile pins Node 24 + the exact pnpm from
# package.json's packageManager field (via corepack), independent of
# what the host's nixpacks snapshot supports.
# ─────────────────────────────────────────────────────────────

# ── build stage ──────────────────────────────────────────────
FROM node:24-slim AS builder
WORKDIR /app

# corepack reads "packageManager" from package.json, so pnpm's version
# has a single source of truth. (Installed explicitly: corepack is
# slated for removal from future Node images.)
RUN npm install -g corepack@latest && corepack enable

# install deps first (own layer → cached until the lockfile changes).
# pnpm-workspace.yaml MUST ride along: it carries onlyBuiltDependencies
# (sharp's build-script approval) — without it, non-interactive installs
# fail with ERR_PNPM_IGNORED_BUILDS.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

# build. SKIP_ENV_VALIDATION is the T3-standard flag for image builds:
# runtime env vars aren't present at build time (see src/env.js).
COPY . .
ENV SKIP_ENV_VALIDATION=1 \
    NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

# ── runtime stage ────────────────────────────────────────────
FROM node:24-slim AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# non-root runtime user
RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

# standalone server bundle (see next.config.js `output: "standalone"`)
# plus the static assets it serves.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
