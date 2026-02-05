# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0-beta.1] - 2026-02-05

### Added

- Improved port handling to better support different deployment scenarios

### Changed

- Refined network configuration to prevent port conflicts and misrouting issues

### Fixed

- Fixed a bug that forced WebSocket connections to use `localhost`, causing issues in Docker and reverse-proxy setups

---

## [1.0.0-alpha.1] - 2026-01-31

### Added

- Initial release of Cactus Pad
- Backend with NestJS and Prisma
- Frontend with React and Vite
- Real-time pad collaboration via WebSocket
- AES-256-GCM encryption for pad content
- Password-protected pads
- Automatic pad expiration mechanism
- Dockerized multi-stage build (`cactus-pad:latest`)

### Changed

- N/A

### Fixed

- N/A
