# Cloudflare Port Configuration for Cactus Pad

This document describes which network ports must be exposed and proxied when running **Cactus Pad** behind Cloudflare. The required ports depend on whether TLS is enabled and whether the traffic is standard HTTP(S) or WebSocket-based.

## Overview

Cactus Pad exposes two logical services:

- **Frontend (HTTP/HTTPS)**: the web user interface
- **WebSockets**: real-time communication used by the application

Each service uses different ports depending on TLS configuration.

## Port Usage

| Port | Protocol               | Purpose    | When to use            |
| ---- | ---------------------- | ---------- | ---------------------- |
| 80   | HTTP                   | Frontend   | TLS is **not** enabled |
| 443  | HTTPS                  | Frontend   | TLS **is** enabled     |
| 8080 | WS (WebSocket)         | WebSockets | TLS is **not** enabled |
| 8443 | WSS (WebSocket Secure) | WebSockets | TLS **is** enabled     |

## Detailed Explanation

### Port 80 – Frontend (HTTP)

Use port **80** when TLS is not enabled. This port serves the Cactus Pad frontend over plain HTTP. Typically, this is only suitable for local development or when TLS termination is handled externally.

### Port 443 – Frontend (HTTPS)

Use port **443** when TLS is enabled. This is the standard HTTPS port and should be used in production environments. When running behind Cloudflare, this is the most common configuration.

### Port 8080 – WebSockets (WS)

Use port **8080** for WebSocket connections when TLS is not enabled. This port handles real-time communication over unencrypted WebSocket (WS).

### Port 8443 – WebSockets (WSS)

Use port **8443** for secure WebSocket connections (WSS) when TLS is enabled. This should be used alongside port 443 for the frontend in secure, production-ready deployments.

## Notes for Cloudflare

- Ensure that Cloudflare is configured to proxy both HTTP(S) and WebSocket traffic.
- When TLS is enabled, Cloudflare should connect to ports **443** and **8443** on the origin.
- Verify that the selected ports are allowed by Cloudflare and exposed by your Docker container.
