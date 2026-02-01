# Contributing to Cactus Pad

Thank you for considering contributing to Cactus Pad!  
Contributions of all kinds are welcome, including bug reports, feature requests, documentation improvements, and code contributions.

Please take a moment to review this document before contributing.

---

## Code of Conduct

By participating in this project, you agree to abide by the rules outlined in the [Code of Conduct](./CODE_OF_CONDUCT.md).  
We expect all contributors to behave respectfully and professionally.

---

## How to Contribute

### Reporting Bugs

If you find a bug:

1. Check the existing issues to avoid duplicates.
2. Open a new issue and include:
   - A clear and descriptive title
   - Steps to reproduce the issue
   - Expected and actual behavior
   - Environment details (OS, Node.js version, browser, etc.)

---

### Suggesting Features

Feature requests are welcome.  
Please open an issue and describe:

- The problem you are trying to solve
- The proposed solution
- Possible alternatives or workarounds

---

## Development Setup

### Prerequisites

- Node.js >= 20
- npm >= 9
- Docker (optional, but recommended)
- A supported database compatible with Prisma

---

### Local Setup

Clone the repository:

```bash
git clone https://github.com/mateocallec/cactus-pad.git
cd cactus-pad
```

#### Backend

```bash
cd backend
cp .env.template .env
# configure environment variables
npm install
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

## Pull Request Process

1. Fork the repository and create a feature branch:

   ```bash
   git checkout -b feature/my-feature
   ```

2. Make sure your code:
   - Follows existing code style and conventions
   - Is well-documented when necessary
   - Does not introduce breaking changes without discussion

3. Test your changes locally.
4. Submit a pull request with:
   - A clear description of the changes
   - The motivation behind them
   - Any relevant issue references

---

## Commit Messages

Please use clear and descriptive commit messages.
While not mandatory, following the [Conventional Commits](https://www.conventionalcommits.org/) specification is encouraged.

---

## Security Issues

Do **not** report security vulnerabilities publicly.
Please refer to [SECURITY.md](./SECURITY.md) for instructions on responsible disclosure.

---

## License

By contributing to this project, you agree that your contributions will be licensed under the **French Patriot License** (see [LICENSE](./LICENSE)).

---

## Disclaimer

The author(s) do not guarantee that contributions will be merged or maintained indefinitely.
All contributions are provided "as is", without any warranty or guarantee of fitness for any particular purpose.
