FROM node:24-slim AS base
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0 TURBO_TELEMETRY_DISABLED=1 CI=true
RUN corepack enable
WORKDIR /app

FROM base AS prune
COPY . .
RUN pnpm dlx turbo@2.11.13 prune @cardboard/api --docker

FROM base AS build
COPY --from=prune /app/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=prune /app/out/full/ .
COPY --from=prune /app/tsconfig.base.json ./tsconfig.base.json
RUN pnpm turbo run build --filter=@cardboard/api...

FROM base AS deps
COPY --from=prune /app/out/json/ .
RUN pnpm install --frozen-lockfile --prod

FROM base AS runtime
ENV NODE_ENV=production
COPY --from=deps --chown=node:node /app /app
COPY --from=build --chown=node:node /app/apps/api/dist ./apps/api/dist
COPY --from=build --chown=node:node /app/packages/scene/dist ./packages/scene/dist
COPY --from=build --chown=node:node /app/packages/fonts/dist ./packages/fonts/dist
COPY --from=build --chown=node:node /app/packages/fonts/files ./packages/fonts/files
COPY --from=build --chown=node:node /app/packages/keys/dist ./packages/keys/dist
COPY --from=build --chown=node:node /app/packages/cardboard-url/dist ./packages/cardboard-url/dist
COPY --from=build --chown=node:node /app/packages/db/dist ./packages/db/dist
COPY --from=build --chown=node:node /app/packages/db/migrations ./packages/db/migrations
USER node
EXPOSE 3001
CMD ["sh", "-c", "node packages/db/dist/migrate.js && exec node apps/api/dist/main.js"]
