# Changelog

All notable changes to **HubSpace** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-14

### Added
- **Curated Resource Atlas**: 153 verified free/freemium tools and personal showcase projects organized across 13 categories (`My Projects`, `AI & Machine Learning`, `Creative Studio & Design`, `Cyber Security & OSINT`, `Education & Coding`, `Books & Literature`, `Presentations & PDF Tools`, `File Sharing & Downloads`, `Software & GitHub Repos`, `Curated Web Indexes`, `Movies & Anime`, `Typing Mastery`, `Games & Simulation`).
- **Hybrid Search & Filtering**: Exact substring matching layered with weighted `Fuse.js` fuzzy matching across titles, URLs, descriptions, tags, and category names, paired with keyboard shortcuts (`/`, `Ctrl/Cmd + K`, `Alt + N`, `Escape`).
- **7 Appearance Themes**: `Obsidian`, `Dracula`, `Matrix Cyber`, `Tokyo Night`, `Nord Frost`, `Amber CRT`, and `Clean Studio` persisted via `localStorage`.
- **View Modes & Persistence**: Detailed cards, compact grid, and dense row list views with client-side JSON backup/restore (`merge` or `replace`) and automatic schema migration (`CURRENT_DATA_VERSION`).
- **Testing & Quality**: Vitest + React Testing Library test suite (`19` passing tests across `5` files) with V8 coverage reporting (`75.66%` statements / `77.27%` lines) and zero-warning `oxlint` enforcement.
- **CI, Releases & Automation**: GitHub Actions workflows for multi-OS CI (`ubuntu-latest` and `windows-latest` on Node `22` and `24`), GitHub Pages deployment, Hugging Face Static Space deployment, Dependabot updates, and `v*.*.*` tag-triggered GitHub Releases.
- **Reproducible Documentation Assets**: Playwright screenshot capture script (`npm run docs:screenshots`) generating UI screenshots in `docs/screenshots/`.
- **Repository Standards**: `.env.example`, `LICENSE` (MIT), `CONTRIBUTING.md`, `SECURITY.md`, `.editorconfig`, `.pre-commit-config.yaml`, and issue/PR templates.

### Changed
- Replaced hardcoded credentials with optional `VITE_VAULT_USERNAME` / `VITE_VAULT_PASSWORD` environment variables (with documented defaults) and accurate client-gate UI labeling.
- Configured Vite relative base (`./`) and Rolldown vendor chunk splitting for portable deployment across GitHub Pages and Hugging Face Spaces.

### Removed
- Unreachable `ConfirmDeleteModal` component and unused Vite template starter assets.
- Paid-only, sunsetted, or broken catalog links identified during domain and pricing audits.
