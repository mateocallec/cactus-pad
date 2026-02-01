# -----------------------------
# Step 1: Base Image
# -----------------------------
FROM debian:bookworm-slim AS base

RUN apt-get update && \
    apt-get install -y curl gnupg ca-certificates build-essential git && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

RUN npm install -g @nestjs/cli

WORKDIR /app

# -----------------------------
# Step 2: Frontend Build
# -----------------------------
FROM base AS frontend-build

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

EXPOSE 2102

# -----------------------------
# Step 3: Backend + Frontend
# -----------------------------
FROM base AS backend

WORKDIR /app

RUN mkdir -p /app/backend /app/frontend

COPY backend/ /app/backend/

WORKDIR /app/backend

RUN npm ci
RUN npx prisma generate
RUN npx nest build
RUN npm prune --production

COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 2100
EXPOSE 2101

ENTRYPOINT ["/entrypoint.sh"]
