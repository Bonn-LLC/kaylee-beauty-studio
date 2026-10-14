# Stage 1: Build dependencies
FROM node:20-slim as deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Stage 2: Build source
FROM node:20-slim as builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules

COPY . .

ENV NODE_ENV=production
ARG API_URL
ENV API_URL=$API_URL

RUN npm run build

# Stage 3: Run source
FROM node:20-slim as runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"
ENV PORT=5678

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 --ingroup nodejs kaylee-studio

# 1. Copy toàn bộ thư mục standalone (đã có sẵn server.js và node_modules tối giản bên trong nó)
COPY --from=builder --chown=kaylee-studio:nodejs /app/.next/standalone ./
# 2. Copy static files (css, js client) vào đúng vị trí của nó
COPY --from=builder --chown=kaylee-studio:nodejs /app/.next/static ./.next/static
# 3. Copy config + public của Next.js vào
COPY --from=builder --chown=kaylee-studio:nodejs /app/next.config.mjs ./
COPY --from=builder --chown=kaylee-studio:nodejs /app/public ./public

EXPOSE 5678

CMD ["node", "server.js"]

