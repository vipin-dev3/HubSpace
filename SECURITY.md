# Security Policy

## Scope & Security Model

**HubSpace** is a **100% client-side static web application**. There is no backend server, database, or telemetry endpoint:
- Bookmarks, theme preferences, and session flags are stored locally in the user's browser (`localStorage` / `sessionStorage`).
- The login gate (`AuthContext.jsx`) is a **UI convenience gate** bundled into client-side JavaScript—it is not intended as cryptographic protection or multi-user authentication. Never deploy private secrets in `VITE_*` build variables.

## Reporting a Vulnerability

If you discover a security issue (such as XSS via bookmark rendering/import, unsafe link handling, or a compromised/malicious domain in `linksData.js`):

1. **Do not** open a public GitHub issue for exploitable vulnerabilities.
2. Report privately via [GitHub Security Advisories](https://github.com/vipin-dev3/HubSpace/security/advisories/new) or contact the maintainer (`vipin-dev3`) directly.
3. Include clear reproduction steps, affected files or URLs, and suggested remediation if known.

Reports are reviewed promptly and patched in the next release.
