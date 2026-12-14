# Contributing to HubSpace

Thank you for your interest in contributing to **HubSpace**!

## Development Setup

1. Ensure **Node.js >= 20.19** (or **22+**) and **npm** are installed.
2. Fork and clone the repository:
   ```bash
   git clone https://github.com/vipin-dev3/HubSpace.git
   cd HubSpace
   npm ci
   ```
3. Optionally copy `.env.example` to `.env.local` if you want to customize local vault credentials.
4. Start the local dev server:
   ```bash
   npm run dev
   ```

## Curating Links (`src/data/linksData.js`)

When proposing additions or domain updates to the directory:
- Verify the target URL is live (returns HTTP `200` and is not parked or shutdown).
- Confirm the service offers a usable free tier or open-source distribution without a mandatory paywall.
- Keep category header counts (`// N. Category Name (X links)`) accurate.
- Bump `CURRENT_DATA_VERSION` in `src/context/LinksContext.jsx` when modifying seed links so existing browsers sync automatically without losing user click counts.

## Quality Checks

Before opening a Pull Request, ensure all checks pass locally:

```bash
npm run lint
npm test
npm run build
```

## Commit Conventions

We follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` — new feature, curated category, or link batch
- `fix:` — bug fix or broken/rotated domain repair
- `docs:` — documentation, README, or changelog updates
- `test:` — unit or component test additions
- `ci:` — GitHub Actions, Dependabot, or release workflow changes
- `refactor:` / `style:` / `chore:` — maintenance and cleanup

Write concise commit messages explaining **why** the change was made, not only what changed.

## Optional Pre-Commit Hooks

If you have [pre-commit](https://pre-commit.com/) installed:
```bash
pre-commit install
```
