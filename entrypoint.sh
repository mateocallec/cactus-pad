#!/bin/bash
set -e

echo "============================"
echo "Starting Fullstack (Frontend & Backend)"
echo "============================"

# Build the backend
echo "Building backend..."
npm run build

# Handle database migrations if schema exists
if [ -f "./prisma/schema.prisma" ]; then
  echo "Running Prisma migrations..."
  npx prisma migrate deploy
fi

# Start the frontend in the background
echo "Starting frontend (background)..."
cd ../frontend
npx serve -s dist -l 2102 & 

# Return to backend folder and start server in foreground
echo "Starting NestJS server (foreground)..."
cd ../backend
npm run start:prod
