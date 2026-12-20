// Shared by the Quick Start screenshot and video scripts: configuration, the API, signing in, resetting the
// demo organization, pasting into editors and drawing the pointer circles. See README.md.

const path = require('path');
const fs = require('fs');

const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');

const APP = (process.env.DOCROUTER_APP_URL || 'http://localhost:5173').replace(/\/$/, '');
const API = (process.env.DOCROUTER_API_URL || APP + '/fastapi').replace(/\/$/, '');
const EMAIL = process.env.DOCROUTER_EMAIL;
const PASSWORD = process.env.DOCROUTER_PASSWORD;
const ORG_NAME = process.env.DOCROUTER_ORG_NAME || 'Quick Start';
const SITE = path.resolve(__dirname, '../..');
const FILES = path.join(SITE, 'assets/files');
const H = { 'X-Requested-With': 'XMLHttpRequest' }; // the API's CSRF check

function requireLogin() {
  if (!EMAIL || !PASSWORD) {
    console.error('Set DOCROUTER_EMAIL and DOCROUTER_PASSWORD (see _demos/quick-start-2026/README.md).');
    process.exit(1);
  }
}

async function api(req, method, url, data) {
  const res = await req.fetch(API + url, { method, headers: H, data });
  if (!res.ok()) throw new Error(`${method} ${url}: ${res.status()} ${await res.text()}`);
  return res.status() === 204 ? null : res.json();
}

/** Sign in through the form and turn off the guided tour for this user. */
async function signIn(page) {
  await page.goto(APP + '/auth/signin', { waitUntil: 'networkidle' });
  await page.fill('input[type=email], input[name=email]', EMAIL);
  await page.fill('input[type=password]', PASSWORD);
  await page.keyboard.press('Enter');
  await page.waitForURL((u) => !u.pathname.startsWith('/auth'), { timeout: 20000 });
  const req = page.context().request;
  const found = await api(req, 'GET', `/v0/account/users?search_name=${encodeURIComponent(EMAIL)}&limit=5`).catch(() => null);
  const me = found && (found.users || []).find((u) => u.email === EMAIL);
  if (me && !me.has_seen_tour) await api(req, 'PUT', `/v0/account/users/${me.id}`, { has_seen_tour: true });
}

/** Find (or create) the demo organization and delete everything in it. Returns its id. */
async function prepareOrg(req) {
  const { organizations } = await api(req, 'GET', '/v0/account/organizations?limit=100');
  let org = organizations.find((o) => o.name === ORG_NAME);
  if (!org) {
    console.log(`Create the "${ORG_NAME}" organization`);
    org = await api(req, 'POST', '/v0/account/organizations', {
      name: ORG_NAME,
      type: 'team',
      ocr_config: { mode: process.env.DOCROUTER_OCR_MODE || 'pymupdf' },
    });
  }
  const id = org.id;
  console.log(`Empty "${ORG_NAME}" (${id})`);
  const list = async (kind) => (await api(req, 'GET', `/v0/orgs/${id}/${kind}?limit=100`))[kind] || [];
  for (const d of await list('documents')) await api(req, 'DELETE', `/v0/orgs/${id}/documents/${d.id}`);
  for (const p of await list('prompts')) await api(req, 'DELETE', `/v0/orgs/${id}/prompts/${p.prompt_id}`);
  for (const s of await list('schemas')) await api(req, 'DELETE', `/v0/orgs/${id}/schemas/${s.schema_id}`);
  for (const t of await list('tags')) await api(req, 'DELETE', `/v0/orgs/${id}/tags/${t.id}`);
  return id;
}

/** Paste text into the first Monaco editor on the page, as a user would (setValue skips the app's handlers). */
async function pasteIntoEditor(page, text) {
  await page.evaluate((t) => navigator.clipboard.writeText(t), text);
  await page.locator('.monaco-editor').first().click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.press('ControlOrMeta+V');
  await page.waitForTimeout(600);
  await page.evaluate(() =>
    window.monaco &&
    window.monaco.editor.getEditors().forEach((e) => {
      e.setScrollTop(0);
      e.setPosition({ lineNumber: 1, column: 1 });
    }),
  );
}

/**
 * The pointer circle: like the docs' step circles (.substeps in assets/css/enterprise.css). `size` is its
 * diameter in CSS pixels of the app; the outline and the label scale with it.
 */
function circleStyle(size) {
  const k = size / 24;
  return {
    position: 'fixed',
    width: size + 'px',
    height: size + 'px',
    borderRadius: '9999px',
    border: `${k}px solid #94a3b8`,
    background: '#ffffff',
    color: '#1a2b4c',
    font: `600 ${12 * k}px/1 Inter, system-ui, sans-serif`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2147483646,
    pointerEvents: 'none',
    boxSizing: 'border-box',
  };
}

/** Where a circle of diameter d goes next to `box`, on `side` (left, right, top, bottom, or inside at the right end). */
function circlePosition(box, side, d, gap) {
  let x = box.x + box.width + gap;
  let y = box.y + box.height / 2 - d / 2;
  if (side === 'left') x = box.x - gap - d;
  if (side === 'inside') x = box.x + box.width - gap - d;
  if (side === 'top' || side === 'bottom') {
    x = box.x + box.width / 2 - d / 2;
    y = side === 'top' ? box.y - gap - d : box.y + box.height + gap;
  }
  return { x, y };
}

/** Draw circles: items are { label, box, side }. Removed by clearPointers. */
async function drawPointers(page, items, size, gap) {
  const placed = items.map((it) => ({ label: it.label, ...circlePosition(it.box, it.side || 'right', size, gap) }));
  await page.evaluate(
    ({ placed, style }) => {
      for (const p of placed) {
        const el = document.createElement('div');
        el.dataset.qsPointer = '1';
        el.textContent = p.label;
        Object.assign(el.style, style, { left: p.x + 'px', top: p.y + 'px' });
        document.body.appendChild(el);
      }
    },
    { placed, style: circleStyle(size) },
  );
}
async function clearPointers(page) {
  await page.evaluate(() => document.querySelectorAll('[data-qs-pointer]').forEach((el) => el.remove()));
}

/** Scroll the page and its scroll containers back to the top, leaving editors' own scroll alone. */
async function scrollToTop(page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    document.querySelectorAll('*').forEach((el) => {
      if (el.scrollTop && !el.closest('.monaco-editor')) el.scrollTop = 0;
    });
  });
  await page.waitForTimeout(200);
}

/** Poll until the newest document's extraction is done; returns the document. onChange(state) runs when its state changes. */
async function waitForExtraction(page, org, { onChange, timeoutMs = 240000 } = {}) {
  const req = page.context().request;
  const until = Date.now() + timeoutMs;
  let doc;
  let last;
  while (Date.now() < until) {
    doc = ((await api(req, 'GET', `/v0/orgs/${org}/documents?limit=1`)).documents || [])[0];
    if (doc && doc.state !== last) {
      last = doc.state;
      if (onChange) await onChange(last);
    }
    if (doc && /llm_completed|llm_failed/.test(doc.state)) break;
    await page.waitForTimeout(2000);
  }
  console.log('  state:', doc && doc.state);
  if (!doc || doc.state !== 'llm_completed') throw new Error('The extraction did not complete');
  return doc;
}

module.exports = {
  chromium, APP, API, SITE, FILES, requireLogin, api, signIn, prepareOrg, pasteIntoEditor,
  circleStyle, drawPointers, clearPointers, scrollToTop, waitForExtraction,
};
