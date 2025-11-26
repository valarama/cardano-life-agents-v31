FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package files
COPY package.json ./
RUN npm install

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Environment variables for build
ENV NEXT_PUBLIC_PROJECT_ID=chennai-geniai
ENV NEXT_PUBLIC_REGION=asia-south1
ENV NEXT_PUBLIC_NETWORK=preview
ENV NEXT_PUBLIC_BLOCKFROST_KEY=previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX
ENV NEXT_PUBLIC_MASUMI_WALLET=addr_test1qzkyc6s9xarrrgr9kxp99q46tc24sfhsl2ygh7aetkc5lgerc5x6f8v3yfl28txcqp99nud4gzcn54yr6vqzaxdlnm0sk8f59u
ENV NEXT_TELEMETRY_DISABLED=1

# Build
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 8080

ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
