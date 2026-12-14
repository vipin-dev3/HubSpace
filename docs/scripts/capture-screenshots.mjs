/**
 * Reproducible UI screenshot generator for HubSpace documentation.
 * Starts a local Vite preview server from `dist/`, logs into the workspace,
 * switches themes/views, and captures real PNG screenshots into `docs/screenshots/`.
 *
 * Usage:
 *   npm run build && npm run docs:screenshots
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..', '..');
const OUT_DIR = path.resolve(ROOT_DIR, 'docs', 'screenshots');

function findBrowserExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }

  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }

  const pwDirs = [
    process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'ms-playwright') : null,
    path.join(os.homedir(), '.cache', 'ms-playwright'),
  ].filter(Boolean);

  for (const pwDir of pwDirs) {
    if (!fs.existsSync(pwDir)) continue;
    const entries = fs
      .readdirSync(pwDir)
      .filter((d) => d.startsWith('chromium-'))
      .sort()
      .reverse();
    for (const entry of entries) {
      const winBin = path.join(pwDir, entry, 'chrome-win64', 'chrome.exe');
      const linuxBin = path.join(pwDir, entry, 'chrome-linux', 'chrome');
      if (fs.existsSync(winBin)) return winBin;
      if (fs.existsSync(linuxBin)) return linuxBin;
    }
  }

  throw new Error(
    'No Chromium/Chrome/Edge executable found. Set CHROME_PATH or install Playwright Chromium.'
  );
}

async function run() {
  if (!fs.existsSync(path.join(ROOT_DIR, 'dist', 'index.html'))) {
    throw new Error('dist/index.html not found. Run "npm run build" before capturing screenshots.');
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const executablePath = findBrowserExecutable();

  const server = await preview({
    root: ROOT_DIR,
    preview: {
      host: '127.0.0.1',
      port: 4173,
      strictPort: true,
    },
  });

  const baseUrl = server.resolvedUrls.local[0];
  let browser;

  try {
    browser = await chromium.launch({
      executablePath,
      headless: true,
    });

    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    // 1. Login Gate (Obsidian Dark)
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, 'login-gate.png') });

    // Unlock workspace using configured or default credentials
    const username = process.env.VITE_VAULT_USERNAME || 'Dracula';
    const password = process.env.VITE_VAULT_PASSWORD || 'Tools';
    await page.getByPlaceholder('Enter username').fill(username);
    await page.getByPlaceholder('Enter password').fill(password);
    await page.getByRole('button', { name: /unlock workspace/i }).click();

    await page.getByText('Total Nodes').waitFor({ state: 'visible' });
    await page.waitForTimeout(600);

    // 2. Dashboard (Obsidian Dark)
    await page.screenshot({ path: path.join(OUT_DIR, 'dashboard-obsidian.png') });

    // 3. Switch to Clean Studio (Light Theme)
    await page.getByLabel('Select color theme').click();
    await page.waitForTimeout(200);
    await page.getByText('Clean Studio').click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, 'dashboard-light.png') });

    // 4. Switch back to Obsidian, filter & Compact Grid view
    await page.getByLabel('Select color theme').click();
    await page.waitForTimeout(150);
    await page.getByText('Obsidian').click();
    await page.getByPlaceholder(/search bookmarks/i).fill('AI');
    await page.getByLabel('Compact grid view').click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, 'search-compact.png') });

    console.log(`Captured 4 screenshots in ${OUT_DIR}`);
  } finally {
    if (browser) await browser.close();
    server.httpServer.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
