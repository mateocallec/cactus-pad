# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in Cactus Pad, please report it responsibly:

1. Send an email to the maintainers at: **mateo@callec.net**

2. Include as much information as possible:
   - Steps to reproduce the issue
   - Expected and actual behavior
   - Environment details (OS, Node.js version, database, etc.)
   - Any logs or screenshots that may help

3. Do **not** disclose the vulnerability publicly until it has been addressed.

---

## Supported Versions

- The latest version of Cactus Pad is actively maintained.
- Older versions may not receive security updates. Users are encouraged to upgrade to the latest release.

---

## Security Practices

Cactus Pad implements the following measures:

- Pad content is encrypted using **AES-256-GCM**
- Passwords are stored using **Argon2 hashing**
- Pads have an optional expiration mechanism to automatically remove old content
- WebSocket communications are used for real-time updates, with clients scoped per pad

> **Note:** While these measures improve security, the author(s) do **not guarantee** full security, compliance, or legal validity. Users should implement additional measures if required by their environment.

---

## Acknowledgements

Thanks to the community for responsible disclosure and testing, which helps maintain a safer application.
