# ==========================================
# Stage 1: Build
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /app

# Enable Yarn 1, matching yarn.lock
RUN corepack enable && corepack prepare yarn@1.22.22 --activate

# Copy dependency manifests
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy application source
COPY . .

# Build application
RUN yarn build


# ==========================================
# Stage 2: Production
# ==========================================
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Enable Yarn 1, matching yarn.lock
RUN corepack enable && corepack prepare yarn@1.22.22 --activate

# Copy dependency manifests
COPY package.json yarn.lock ./

# Install production dependencies
RUN yarn install --frozen-lockfile --production && yarn cache clean

# Copy compiled application
COPY --from=builder /app/dist ./dist

# Set ownership
RUN chown -R node:node /app

# Switch to non-root user
USER node

EXPOSE 3000

CMD ["node", "dist/main.js"]