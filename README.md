<div align="center">
    <a href="https://github.com/mateocallec/cactus-pad"><img src="https://github.com/mateocallec/cactus-pad/blob/main/documentation/images/logo.png?raw=true" alt="Cactus Pad" height="217" /></a>
</div>

<div>&nbsp;</div>

<div align="center">
    <a href="https://github.com/mateocallec/cactus-pad/releases"><img src="https://img.shields.io/github/v/release/mateocallec/cactus-pad?label=lastest%20release&color=blue" alt="Latest release" /></a>
    <img src="https://img.shields.io/badge/platform-Debian-darkred" alt="Supported platforms" />
    <a href="https://hub.docker.com/r/mateocallec/cactus-pad"><img src="https://img.shields.io/badge/docker-cactus--pad-blue?logo=docker" alt="Docker" /></a>
</div>

<hr />

# Cactus Pad

Cactus Pad is a collaborative pad application built with **NestJS** for the backend and **React + Vite** for the frontend. It allows users to create, edit, and share pads in real time. Pads can be optionally password-protected and expire automatically after a configurable duration.

---

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Running with Docker](#running-with-docker)
  - [Running Locally](#running-locally)
- [Environment Variables](#environment-variables)
- [Security](#security)
- [License](#license)
- [Disclaimer](#disclaimer)
- [GitHub](#github)

---

## Features

- Real-time collaborative pads using WebSockets
- Optional password protection for pads
- Automatic expiration of pads
- AES-256-GCM encryption for pad content
- REST & WebSocket APIs
- Fully dockerized for easy deployment

---

## Architecture

```

root/
├─ backend/ # NestJS + Prisma backend
├─ frontend/ # React + Vite frontend
├─ Dockerfile # Multi-stage Docker build
├─ entrypoint.sh # Starts backend & frontend
├─ .env.template
├─ LICENSE
└─ SECURITY.md

```

- **Backend**: NestJS, Prisma ORM, PostgreSQL database
- **Frontend**: React, Vite
- **Docker**: Multi-stage Dockerfile for production-ready image
- **WebSocket Gateway**: Handles real-time pad updates

---

## Getting Started

### Prerequisites

- Node.js >= 20
- npm >= 9
- Docker & Docker Compose (for containerized deployment)

---

### Running with Docker

Build and run the image:

```bash
docker build -t cactus-pad:latest .
docker run -p 2100:2100 -p 2101:2101 -p 2102:2102 cactus-pad:latest
```

- **2100** → NestJS backend API
- **2101** → WebSocket server
- **2102** → Frontend (Vite)

> The container runs both frontend and backend using `entrypoint.sh`.

---

### Running Locally

#### Backend

```bash
cd backend
npm install
cp .env.template .env
# configure .env
npm run build
npm run start:prod
```

#### Frontend

```bash
cd frontend
npm install
npm run build
npx serve -s dist -l 2102
```

---

## Environment Variables

Copy `.env.template` to `.env` and configure:

```env
# Database configuration
DB_USER=
DB_PASSWORD=
DB_NAME=
DB_ENCRYPTION=

# Application configuration
CACTUS_PAD_EXPIRATION=
CACTUS_DOMAIN=
CACTUS_USE_TLS=
CACTUS_FRONTEND_PORT=
CACTUS_WS_PORT=
```

- `DB_ENCRYPTION` → used for AES-256-GCM encryption of pad content
- `CACTUS_PAD_EXPIRATION` → pad expiration in seconds (default 2 days)
- `CACTUS_DOMAIN` → domain or IP
- `CACTUS_USE_TLS` → set to true if you want to use HTTPS ans WSS
- `CACTUS_FRONTEND_PORT` → frontend port
- `CACTUS_WS_PORT` → websockets port

---

## Security

- Sensitive pad content is encrypted using AES-256-GCM.
- Passwords are hashed using Argon2.
- A `SECURITY.md` file is included for reporting security issues.

---

## License

Released under the **French Patriot License** (see [LICENSE](./LICENSE)).

---

## Disclaimer

The author(s) do **not guarantee** that the privacy policy, terms of service, or any security measures are legally valid or compliant in any jurisdiction. Use at your own risk.

---

## GitHub

Source code and issues: [https://github.com/mateocallec/cactus-pad](https://github.com/mateocallec/cactus-pad)

Docker image: `cactus-pad:latest`
