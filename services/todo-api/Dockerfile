FROM node:20-alpine AS builder
WORKDIR /app

# Install root deps
COPY package.json package-lock.json* ./
COPY turbo.json tsconfig.base.json ./
COPY packages ./packages
COPY services/todo-api ./services/todo-api

RUN npm install
RUN npx turbo run build --filter=todo-api

FROM node:20-alpine AS runner
WORKDIR /app

COPY --from=builder /app/services/todo-api/dist ./dist
COPY --from=builder /app/services/todo-api/package.json ./package.json
RUN npm install --omit=dev

ENV NODE_ENV=production
ENV PORT=4000

CMD ["node", "dist/index.js"]
