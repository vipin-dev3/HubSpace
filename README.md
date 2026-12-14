# HubSpace — Curated Digital Atlas & Bookmark Directory

[![CI](https://github.com/vipin-dev3/HubSpace/actions/workflows/ci.yml/badge.svg)](https://github.com/vipin-dev3/HubSpace/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/vipin-dev3/HubSpace/actions/workflows/deploy.yml/badge.svg)](https://github.com/vipin-dev3/HubSpace/actions/workflows/deploy.yml)
[![Deploy to Hugging Face Space](https://github.com/vipin-dev3/HubSpace/actions/workflows/huggingface.yml/badge.svg)](https://github.com/vipin-dev3/HubSpace/actions/workflows/huggingface.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-v0.1.0-10b981.svg)](CHANGELOG.md)

**A fast, client-side bookmark directory and curated web intelligence atlas built with React 19, Vite 8, and Tailwind CSS.**

Browser bookmarks quickly turn into unsearchable folders full of dead links, cluttered across devices. **HubSpace** packages **153 verified free/freemium web tools and personal projects** across **13 categories** into a single static web app with instant hybrid search, 7 architectural themes, zero-backend `localStorage` persistence, and one-click JSON backup/restore.

- **Live Demo (GitHub Pages)**: [https://vipin-dev3.github.io/HubSpace/](https://vipin-dev3.github.io/HubSpace/)
- **Live Mirror (Hugging Face Space)**: [https://huggingface.co/spaces/vipin-dev7/HubSpace](https://huggingface.co/spaces/vipin-dev7/HubSpace)

---

## Visual Showcase

| Dashboard (`Obsidian` Dark Theme) | Dashboard (`Clean Studio` Light Theme) |
| :---: | :---: |
| ![HubSpace Dashboard Dark](docs/screenshots/dashboard-obsidian.png) | ![HubSpace Dashboard Light](docs/screenshots/dashboard-light.png) |

| Client Session Gate | Hybrid Search & Compact View |
| :---: | :---: |
| ![HubSpace Login Gate](docs/screenshots/login-gate.png) | ![HubSpace Compact Search](docs/screenshots/search-compact.png) |

*(Screenshots are generated directly from the built `dist/` bundle via `npm run docs:screenshots`.)*

---

## How It Works (Architecture)

```mermaid
flowchart TD
    A["index.html + main.jsx"] --> B["ThemeProvider<br/>(7 Themes + CSS Variables)"]
    B --> C["AuthProvider<br/>(Client UI Session Gate)"]
    C -->|Locked| D["LoginPage"]
    C -->|Unlocked| E["LinksProvider<br/>(Seed Merge + localStorage Sync)"]

    E --> F["INITIAL_LINKS (153)<br/>+ Custom User Links"]
    F --> G["Hybrid Filter Engine<br/>Exact Substring + Fuse.js Fuzzy"]

    G --> H["Header & StatsOverview"]
    G --> I["FilterBar & Category Pills"]
    G --> J["CategorySection<br/>Detailed / Compact / List Views"]
    E --> K["AddEditLinkModal &<br/>ImportExportModal (JSON)"]
```

### Core Data Flow
1. **Session & Theme Hydration**: `ThemeProvider` reads `hubspace_theme` from `localStorage` and applies `data-theme` + Tailwind `.dark` classes. `AuthProvider` checks `localStorage` / `sessionStorage` for an active UI session.
2. **Versioned Catalog Sync**: On startup, `LinksProvider` compares `hubspace_data_version` against `CURRENT_DATA_VERSION` (`src/context/LinksContext.jsx`). When the curated seed catalog updates, new/repaired URLs merge cleanly into browser storage while preserving user `clickCount` telemetry and user-created bookmarks (`link-<timestamp>-<id>`).
3. **Hybrid Search Pipeline**: Typing in the command bar runs exact substring matching first (ranking direct title/URL/tag hits at the top), then appends unique `Fuse.js` fuzzy matches, filtered by active category and tag chips.
4. **Static Portability**: Built with relative paths (`base: './'`), the same `dist/` bundle runs cleanly on GitHub Pages (`/HubSpace/`), Hugging Face Static Spaces (`/`), or any local HTTP server.

---

## Quick Start (< 60 Seconds)

### Prerequisites
- **Node.js `22.12+`** (or **`24+`**) and **npm**
- Git

### Install & Run from Source

```bash
# 1. Clone the repository
git clone https://github.com/vipin-dev3/HubSpace.git
cd HubSpace

# 2. Install exact lockfile dependencies
npm ci

# 3. (Optional) Customize local vault credentials
cp .env.example .env.local

# 4. Start the Vite development server
npm run dev
```

Open **`http://localhost:5173`** and sign in with your configured credentials (default from `.env.example`: username `Dracula`, password `Tools`).

---

## Reference Tables

### npm Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite hot-reload dev server (`http://localhost:5173`) |
| `npm run lint` | Run `oxlint` static analysis across `src/` |
| `npm test` | Run all Vitest unit & integration tests once |
| `npm run test:coverage` | Run Vitest with V8 coverage (`coverage/` summary + `lcov`) |
| `npm run build` | Build optimized, chunk-split static bundle into `dist/` |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run docs:screenshots` | Rebuild and regenerate PNG screenshots in `docs/screenshots/` |

### Environment Variables (`.env.example`)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_VAULT_USERNAME` | `Dracula` | Optional override for the client UI login username |
| `VITE_VAULT_PASSWORD` | `Tools` | Optional override for the client UI login passphrase |

> [!NOTE]
> Variables prefixed with `VITE_` are compiled into static client JavaScript by Vite. Treat the login screen as a convenience workspace gate rather than server-side security.

### Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `/` or `Ctrl + K` / `Cmd + K` | Focus the command search bar |
| `Alt + N` | Open the **New Bookmark Node** modal |
| `Escape` | Clear search / active tag and reset filters |

### Browser Storage Keys

| Key | Storage | Purpose |
| :--- | :--- | :--- |
| `hubspace_auth_session` | `localStorage` / `sessionStorage` | Active client session metadata |
| `hubspace_theme` | `localStorage` | Selected appearance theme ID |
| `hubspace_data_version` | `localStorage` | Seed catalog migration version marker |
| `hubspace_categories` | `localStorage` | Active category metadata |
| `hubspace_links` | `localStorage` | Merged curated + custom bookmarks |
| `hubspace_view_mode` | `localStorage` | Selected layout (`detailed`, `compact`, or `list`) |

---

## Sample Usage & Verified Output

### 1. JSON Backup / Restore Schema

Use **Sync** in the header to export or import bookmarks. Both `"merge"` (keeps existing links and adds new URLs) and `"replace"` modes accept:

```json
{
  "version": "1.0",
  "exportedAt": "2026-12-14T10:00:00.000Z",
  "generator": "HubSpace Bookmark Directory",
  "categories": [
    { "id": "ai-tools", "name": "AI & Machine Learning" }
  ],
  "links": [
    {
      "id": "link-1790000000000-demo",
      "title": "Hugging Face",
      "url": "https://huggingface.co/",
      "description": "Open model, dataset, and Space hub.",
      "categoryId": "ai-tools",
      "tags": ["AI", "Models"],
      "isPinned": false,
      "clickCount": 0,
      "createdAt": "2026-12-14T10:00:00.000Z"
    }
  ]
}
```

### 2. Real Test & Coverage Run Output (`npm run test:coverage`)

```text
 RUN  v5.1.2 C:/Users/avata/PROJECTS/My List
      Coverage enabled with v8

 ✓ src/test/urlHelper.test.js (5 tests) 18ms
 ✓ src/test/linksData.test.js (3 tests) 56ms
 ✓ src/test/contexts.test.jsx (5 tests) 171ms
 ✓ src/test/components.test.jsx (5 tests) 462ms
 ✓ src/test/app.test.jsx (1 test) 2330ms

 Test Files  5 passed (5)
      Tests  19 passed (19)

 % Coverage report from v8
All files : 75.66% Stmts | 69.39% Branch | 62.88% Funcs | 77.27% Lines
```

---

## Features & Directory Scope

- **7 Custom Themes**: `Obsidian`, `Dracula`, `Matrix Cyber`, `Tokyo Night`, `Nord Frost`, `Amber CRT`, and `Clean Studio`.
- **13 Curated Categories (153 Verified Links)**:
  - `My Projects` (`7` personal projects showcase), `AI & Machine Learning` (`26`), `Creative Studio & Design` (`28`), `Cyber Security & OSINT` (`20`), `Education & Coding` (`21`), `Books & Literature` (`8`), `Presentations & PDF Tools` (`6`), `File Sharing & Downloads` (`6`), `Software & GitHub Repos` (`11`), `Curated Web Indexes` (`6`), `Movies & Anime` (`9`), `Typing Mastery` (`3`), `Games & Simulation` (`2`).
- **3 Responsive Views**: Detailed cards, compact grid, and list rows with 1-click URL copy, tag filtering, and collapsible category headers.

---

## Tech Stack & Dependencies

### Runtime Dependencies

| Package | Version | Justification |
| :--- | :--- | :--- |
| `react` / `react-dom` | `^19.3.1` | Component UI rendering and context-driven state architecture |
| `fuse.js` | `^7.5.0` | Lightweight zero-dependency client-side fuzzy search engine |
| `framer-motion` | `^14.5.0` | Smooth modal, dropdown, and category accordion animations |
| `lucide-react` | `^1.61.0` | Tree-shakable vector icon library for UI and category emblems |
| `tailwindcss` | `^3.4.19` | Utility-first styling with CSS variable theme switching |
| `clsx` / `tailwind-merge` | `^2.1.1` / `^3.7.0` | Safe conditional class composition without Tailwind conflicts |
| `postcss` / `autoprefixer` | `^8.5.31` / `^10.6.1` | CSS transformation pipeline and vendor prefixing |

### Development & Verification Dependencies

| Package | Version | Justification |
| :--- | :--- | :--- |
| `vite` / `@vitejs/plugin-react` | `^8.3.4` / `^6.1.2` | Fast local dev server and Rollup/Rolldown production bundling |
| `oxlint` | `^1.88.0` | Ultra-fast static analysis for React hooks and Fast Refresh safety |
| `vitest` / `@vitest/coverage-v8` | `^5.1.2` | Fast Vite-native test runner and V8 code coverage reporting |
| `@testing-library/react` / `jest-dom` | `^16.3.3` / `^8.0.0` | User-centric DOM and React component behavior testing |
| `jsdom` | `^31.3.0` | Browser DOM emulation for headless unit and integration tests |
| `playwright-core` | `^1.66.0` | Reproducible automated UI screenshot capture (`docs/scripts/`) |

---

## Folder Structure

```text
HubSpace/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report and link/feature suggestion forms
│   ├── workflows/
│   │   ├── ci.yml              # Lint, Vitest coverage, build, npm audit (Ubuntu & Windows)
│   │   ├── deploy.yml          # GitHub Pages auto-deploy on main
│   │   ├── huggingface.yml     # Hugging Face Static Space auto-sync on main
│   │   └── release.yml         # Tag-triggered (v*.*.*) GitHub Release + SHA256SUMS
│   ├── dependabot.yml          # Weekly npm and GitHub Actions updates
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── screenshots/            # Regenerable PNG UI screenshots
│   └── scripts/
│       └── capture-screenshots.mjs
├── public/
│   ├── favicon.svg             # Theme-adaptive browser tab icon
│   ├── favicon-dark-256.png    # Mobile / fallback dark favicon
│   ├── favicon-light-256.png   # Mobile / fallback light favicon
│   └── logo.svg                # Adaptive SVG emblem
├── src/
│   ├── assets/                 # Bundled theme-adaptive logo PNGs
│   ├── components/
│   │   ├── auth/               # LoginPage session gate
│   │   ├── common/             # BrandLogo, CategoryIcon, FaviconImage, ThemeSelector, Toast
│   │   ├── dashboard/          # Header, StatsOverview, FilterBar, EmptyState
│   │   ├── links/              # CategorySection, LinkCardDetailed, LinkCardCompact, LinkRowList
│   │   └── modals/             # AddEditLinkModal, ImportExportModal
│   ├── constants/              # 7 theme metadata definitions
│   ├── context/                # AuthProvider, ThemeProvider, LinksProvider, store.js
│   ├── data/                   # Curated categories & 153 bookmark entries (linksData.js)
│   ├── hooks/                  # useContexts, useKeyboardShortcuts
│   ├── test/                   # Vitest unit & integration suite
│   ├── utils/                  # URL parsing, validation, and favicon helpers
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .editorconfig
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── .pre-commit-config.yaml
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Roadmap

- [ ] Periodic automated link-rot checker script in CI / manual dispatch to flag 404 or redirected domains
- [ ] Optional Codecov integration if external coverage badge hosting is enabled
- [ ] Drag-and-drop custom category ordering and collection profiles
- [ ] Browser bookmark HTML import parser alongside existing JSON sync

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for commit conventions, link curation rules, and local verification steps, and see [SECURITY.md](SECURITY.md) for security reporting.

## License

Licensed under the [MIT License](LICENSE).
