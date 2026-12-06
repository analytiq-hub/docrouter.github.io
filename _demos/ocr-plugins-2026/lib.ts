// Shared by reset.ts and run-demo.ts: steps.yaml, the demo user's credentials, Chrome, signing in, and
// calling the app's API as the signed-in user (from the page: the session cookie, the CSRF header, and
// Vite's /api proxy, so the API sees the same origin as the UI).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import puppeteer from 'puppeteer-core';
import type { Browser, Page } from 'puppeteer-core';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const OUT = path.join(HERE, 'out');

export type Action = Record<string, any>;
export type Step = { part: string; caption: string; actions?: Action[]; hold?: number };
export const doc = yaml.load(fs.readFileSync(path.join(HERE, 'steps.yaml'), 'utf8')) as { config: any; steps: Step[] };
export const cfg = doc.config;

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export const log = (...a: unknown[]) => console.log(new Date().toISOString().slice(11, 19), ...a);

/** A path in steps.yaml: relative to this folder. */
export const local = (p: string) => path.resolve(HERE, p);

/** DEMO_EMAIL and DEMO_PASSWORD, from the environment or a git-ignored .env next to this file. */
export function credentials(): { email: string; password: string } {
  const env: Record<string, string> = {};
  const file = path.join(HERE, '.env');
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
  const email = process.env.DEMO_EMAIL ?? env.DEMO_EMAIL;
  const password = process.env.DEMO_PASSWORD ?? env.DEMO_PASSWORD;
  if (!email || !password) throw new Error(`DEMO_EMAIL / DEMO_PASSWORD missing: set them, or put them in ${file}`);
  return { email, password };
}

export async function launch(headless: boolean): Promise<{ browser: Browser; page: Page }> {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless,
    defaultViewport: headless ? cfg.viewport : null,
    args: [
      `--window-size=${cfg.viewport.width},${cfg.viewport.height}`,
      ...(headless ? [] : ['--start-fullscreen', '--disable-infobars']),
      '--no-default-browser-check',
    ],
    ignoreDefaultArgs: ['--enable-automation'],
  });
  const page = (await browser.pages())[0] ?? (await browser.newPage());
  page.setDefaultTimeout(20000);
  return { browser, page };
}

/** Load a page of the app. Vite's dev server keeps a socket open, so "almost idle" is the signal. */
export async function open(page: Page, url: string) {
  await page.goto(url.startsWith('http') ? url : cfg.base_url + url, { waitUntil: 'networkidle2', timeout: 60000 });
}

export async function signIn(page: Page) {
  const { email, password } = credentials();
  await open(page, '/auth/signin');
  await page.type('#email', email);
  await page.type('#password', password);
  await page.click('button[type=submit]');
  // A rejected sign-in stays on the page (no navigation), so wait for the URL rather than a navigation.
  const left = await page
    .waitForFunction(() => !location.pathname.startsWith('/auth/signin'), { timeout: 15000 })
    .then(() => true, () => false);
  if (!left) throw new Error(`Sign-in failed for ${email}: check DEMO_EMAIL / DEMO_PASSWORD in ${path.join(HERE, '.env')}`);
  await page.waitForNetworkIdle({ idleTime: 500, timeout: 30000 }).catch(() => {});
}

/** Call the API from the page as the signed-in user. Throws on an error status, with the API's detail. */
export async function api(page: Page, method: string, pathname: string, body?: unknown): Promise<any> {
  const r = await page.evaluate(
    async (m: string, u: string, b: string | null) => {
      const res = await fetch(u, {
        method: m,
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest', ...(b ? { 'Content-Type': 'application/json' } : {}) },
        body: b ?? undefined,
      });
      const text = await res.text();
      return { status: res.status, text };
    },
    method,
    `/api${pathname}`,
    body === undefined ? null : JSON.stringify(body),
  );
  if (r.status >= 400) throw new Error(`${method} ${pathname}: ${r.status} ${r.text.slice(0, 300)}`);
  return r.text ? JSON.parse(r.text) : null;
}

/** Upload a local file as a document of the team (multipart, from the page). */
export async function upload(page: Page, teamId: string, file: string, name: string, tagIds: string[] = []): Promise<any> {
  const b64 = fs.readFileSync(file).toString('base64');
  const r = await page.evaluate(
    async (u: string, data: string, n: string, tags: string[]) => {
      const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
      const form = new FormData();
      form.append('file', new Blob([bytes], { type: 'application/pdf' }), n);
      form.append('name', n);
      if (tags.length) form.append('tag_ids', JSON.stringify(tags));
      const res = await fetch(u, { method: 'POST', credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' }, body: form });
      return { status: res.status, text: await res.text() };
    },
    `/api/v0/teams/${teamId}/documents`,
    b64,
    name,
    tagIds,
  );
  if (r.status >= 400) throw new Error(`upload ${name}: ${r.status} ${r.text.slice(0, 300)}`);
  return JSON.parse(r.text);
}

/** The team's id, by its name in steps.yaml. */
export async function teamId(page: Page): Promise<string> {
  const r = await api(page, 'GET', '/v0/account/teams?skip=0&limit=1000');
  const team = (r.teams ?? []).find((t: any) => t.name === cfg.team);
  if (!team) throw new Error(`No team named '${cfg.team}' for this user`);
  return team.id;
}

/** The team's documents with exactly this name. */
export async function docsNamed(page: Page, team: string, name: string): Promise<any[]> {
  const r = await api(page, 'GET', `/v0/teams/${team}/documents?limit=100&name_search=${encodeURIComponent(name)}`);
  return (r.documents ?? []).filter((d: any) => d.document_name === name);
}
