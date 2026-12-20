#!/usr/bin/env node
// Captures the Quick Start screenshots (docs/quick-start.md) from a running DocRouter app.
//
// It signs in, empties the "Quick Start" organization (creating it if needed), then follows the guide
// in the UI with the sample files from assets/files: creates the tag, the schema and the prompt, uploads
// the ACORD 80 PDF with the tag, waits for the extraction and opens the document.
//
// Each step is one screenshot of the whole app window, at 2x, saved as WebP in assets/images/quick-start/.
// Before each capture the script draws the step's pointers into the page: small outline circles labelled
// like the guide's sub-steps (1a, 1b, ...), styled like the step circles of the docs (.step in
// assets/css/enterprise.css) and sized so they show at the same 24px on the page.
//
// See scripts/screenshots/README.md for how to run it.

const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');

const APP = (process.env.DOCROUTER_APP_URL || 'http://localhost:5173').replace(/\/$/, '');
const API = (process.env.DOCROUTER_API_URL || APP + '/fastapi').replace(/\/$/, '');
const EMAIL = process.env.DOCROUTER_EMAIL;
const PASSWORD = process.env.DOCROUTER_PASSWORD;
const ORG_NAME = process.env.DOCROUTER_ORG_NAME || 'Quick Start';
const SITE = path.resolve(__dirname, '../..');
const OUT = process.env.OUT_DIR || path.join(SITE, 'assets/images/quick-start');
const FILES = path.join(SITE, 'assets/files');

// What the guide creates. Keep in step with docs/quick-start.md.
const TAG = 'insurance_application';
const TAG_DESCRIPTION = 'ACORD insurance application forms';
const NAME = 'ACORD clearance search'; // the schema and the prompt
const MODEL = process.env.DOCROUTER_MODEL || 'gemini/gemini-3.1-flash-lite';
const SAMPLE_PDF = path.join(FILES, 'Acord80_Homeowners_App.pdf');
const SAMPLE_PROMPT = path.join(FILES, 'acord_clearance_search_prompt.txt');
const SAMPLE_SCHEMA = path.join(FILES, 'acord_clearance_search_schema.json');

const H = { 'X-Requested-With': 'XMLHttpRequest' }; // the API's CSRF check
const WIDTH = 1100; // app window width; the docs show the screenshots 768px wide (the docs-compact column)
const SHOWN = 768;
const SCALE = SHOWN / WIDTH;

if (!EMAIL || !PASSWORD) {
  console.error('Set DOCROUTER_EMAIL and DOCROUTER_PASSWORD (see scripts/screenshots/README.md).');
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });

// --- helpers ---------------------------------------------------------------------------------------

async function api(req, method, url, data) {
  const res = await req.fetch(API + url, { method, headers: H, data });
  if (!res.ok()) throw new Error(`${method} ${url}: ${res.status()} ${await res.text()}`);
  return res.status() === 204 ? null : res.json();
}

/**
 * Draw pointers: for each { label, at, side }, an outline circle next to the element `at` (a locator, or
 * `box`, a box measured earlier), on its `side` (left, right, top, bottom, or inside at the right end; default right). Same look as the docs' step circles, scaled
 * by 1/SCALE so they show at 24px.
 */
async function pointers(page, items) {
  // Back to the top of the page (clicking into an editor can scroll it), keeping editors' own scroll.
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    document.querySelectorAll('*').forEach((el) => {
      if (el.scrollTop && !el.closest('.monaco-editor')) el.scrollTop = 0;
    });
  });
  await page.waitForTimeout(200);
  const boxes = [];
  for (const it of items) {
    const box = it.box || (await it.at.first().boundingBox());
    if (!box) throw new Error(`No element for pointer ${it.label}`);
    boxes.push({ label: it.label, side: it.side || 'right', box });
  }
  await page.evaluate(
    ({ boxes, scale }) => {
      const d = 24 / scale;
      const gap = 6 / scale;
      for (const { label, side, box } of boxes) {
        const el = document.createElement('div');
        el.dataset.qsPointer = '1';
        el.textContent = label;
        let x = box.x + box.width + gap;
        let y = box.y + box.height / 2 - d / 2;
        if (side === 'left') x = box.x - gap - d;
        if (side === 'inside') x = box.x + box.width - gap - d; // inside the element, at its right end
        if (side === 'top' || side === 'bottom') {
          x = box.x + box.width / 2 - d / 2;
          y = side === 'top' ? box.y - gap - d : box.y + box.height + gap;
        }
        Object.assign(el.style, {
          position: 'fixed',
          left: x + 'px',
          top: y + 'px',
          width: d + 'px',
          height: d + 'px',
          borderRadius: '9999px',
          border: `${1 / scale}px solid #94a3b8`,
          background: '#ffffff',
          color: '#1a2b4c',
          font: `600 ${12 / scale}px/1 Inter, system-ui, sans-serif`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2147483647,
          pointerEvents: 'none',
          boxSizing: 'border-box',
        });
        document.body.appendChild(el);
      }
    },
    { boxes, scale: SCALE },
  );
}
async function clearPointers(page) {
  await page.evaluate(() => document.querySelectorAll('[data-qs-pointer]').forEach((el) => el.remove()));
}

/** Capture the window to OUT/<name>.webp (via cwebp, from Homebrew's webp package), then clear the pointers. */
async function shot(page, name) {
  await page.waitForTimeout(400);
  const png = path.join(OUT, name + '.png');
  const webp = path.join(OUT, name + '.webp');
  await page.screenshot({ path: png });
  execFileSync('cwebp', ['-quiet', '-q', '88', png, '-o', webp]);
  fs.unlinkSync(png);
  await clearPointers(page);
  console.log('  wrote', path.relative(SITE, webp));
}

/** Paste text into the first Monaco editor on the page, as a user would (setValue skips the app's handlers). */
async function pasteIntoEditor(page, text) {
  await page.evaluate((t) => navigator.clipboard.writeText(t), text);
  await page.locator('.monaco-editor').first().click();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.press('ControlOrMeta+V');
  await page.waitForTimeout(600);
  await page.evaluate(() => window.monaco && window.monaco.editor.getEditors().forEach((e) => { e.setScrollTop(0); e.setPosition({ lineNumber: 1, column: 1 }); }));
}

/** Dialog backdrops blur the page; turn that off so the controls behind a dialog stay readable. */
const NO_BLUR = '*, *::before, *::after { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }';

// --- the organization ------------------------------------------------------------------------------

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

// --- main ------------------------------------------------------------------------------------------

(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
  const ctx = await browser.newContext({
    viewport: { width: WIDTH, height: 760 },
    deviceScaleFactor: 2,
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await ctx.newPage();
  // By CSS, not role: an open dialog hides the rest of the page from role queries.
  const sidebar = (name) => page.locator('nav a').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });

  console.log('Sign in');
  await page.goto(APP + '/auth/signin', { waitUntil: 'networkidle' });
  await page.fill('input[type=email], input[name=email]', EMAIL);
  await page.fill('input[type=password]', PASSWORD);
  await page.keyboard.press('Enter');
  await page.waitForURL((u) => !u.pathname.startsWith('/auth'), { timeout: 20000 });

  // No guided tour over the screenshots.
  const found = await api(ctx.request, 'GET', `/v0/account/users?search_name=${encodeURIComponent(EMAIL)}&limit=5`).catch(() => null);
  const me = found && (found.users || []).find((u) => u.email === EMAIL);
  if (me && !me.has_seen_tour) await api(ctx.request, 'PUT', `/v0/account/users/${me.id}`, { has_seen_tour: true });

  const ORG = await prepareOrg(ctx.request);
  const O = `${APP}/orgs/${ORG}/`;
  const count = async (kind) => ((await api(ctx.request, 'GET', `/v0/orgs/${ORG}/${kind}`))[kind] || []).length;

  console.log('1. Tag');
  await page.goto(O + 'tags', { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: NO_BLUR });
  const newTag = page.getByRole('button', { name: /New tag/i });
  const newTagBox = await newTag.boundingBox();
  await newTag.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Name').fill(TAG);
  await dialog.getByLabel('Description').fill(TAG_DESCRIPTION);
  await dialog.getByText('New tag', { exact: true }).click(); // blur the field
  await pointers(page, [
    { label: '1a', at: sidebar('Tags'), side: 'inside' },
    { label: '1b', box: newTagBox, side: 'left' }, // behind the dialog
    { label: '1c', at: dialog.getByLabel('Name'), side: 'left' },
    { label: '1d', at: dialog.getByRole('button', { name: 'Save' }) },
  ]);
  await shot(page, 'create-tag');
  await dialog.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(1000);
  if (!(await count('tags'))) throw new Error('The tag was not saved');

  console.log('2. Schema');
  await page.goto(O + 'schemas', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /New schema/i }).click();
  await page.getByText('JSON Schema', { exact: true }).first().click();
  await pasteIntoEditor(page, fs.readFileSync(SAMPLE_SCHEMA, 'utf8'));
  await page.getByPlaceholder('Schema Name').fill(NAME);
  await page.getByText('Create Schema', { exact: true }).first().click(); // blur
  await pointers(page, [
    { label: '2a', at: sidebar('Schemas'), side: 'inside' },
    { label: '2c', at: page.getByPlaceholder('Schema Name'), side: 'left' },
    { label: '2d', at: page.getByText('JSON Schema', { exact: true }).first() },
    { label: '2e', at: page.locator('.monaco-editor').first(), side: 'left' },
    { label: '2f', at: page.getByRole('button', { name: 'Save Schema' }) },
  ]);
  await shot(page, 'create-schema');
  await page.getByRole('button', { name: 'Save Schema' }).click();
  await page.waitForTimeout(1500);
  if (!(await count('schemas'))) throw new Error('The schema was not saved');

  console.log('3. Prompt');
  await page.setViewportSize({ width: WIDTH, height: 1180 });
  await page.goto(O + 'prompts', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /New prompt/ }).click();
  await pasteIntoEditor(page, fs.readFileSync(SAMPLE_PROMPT, 'utf8'));
  await page.getByPlaceholder('Prompt Name').fill(NAME);
  const selects = page.locator('select');
  const pick = async (sel, prefix) => {
    const label = (await sel.locator('option').allTextContents()).find((t) => t.startsWith(prefix));
    if (!label) throw new Error(`No option starting with "${prefix}"`);
    await sel.selectOption({ label });
  };
  await pick(selects.nth(0), MODEL + ' ');
  await pick(selects.nth(1), NAME);
  await page.getByRole('checkbox', { name: TAG }).check();
  await page.getByText('Create Prompt', { exact: true }).first().click(); // blur
  await pointers(page, [
    { label: '3a', at: sidebar('Prompts'), side: 'inside' },
    { label: '3c', at: page.getByPlaceholder('Prompt Name'), side: 'left' },
    { label: '3d', at: page.locator('.monaco-editor').first(), side: 'left' },
    { label: '3e', at: selects.nth(0), side: 'left' },
    { label: '3f', at: selects.nth(1), side: 'left' },
    { label: '3g', at: page.getByRole('checkbox', { name: TAG }), side: 'left' },
    { label: '3h', at: page.getByRole('button', { name: 'Save Prompt' }) },
  ]);
  await shot(page, 'create-prompt');
  await page.getByRole('button', { name: 'Save Prompt' }).click();
  await page.waitForTimeout(1500);
  if (!(await count('prompts'))) throw new Error('The prompt was not saved');
  await page.setViewportSize({ width: WIDTH, height: 760 });

  console.log('4. Upload');
  await page.goto(O + 'upload', { waitUntil: 'networkidle' }); // Documents > Upload documents
  await page.setInputFiles('input[type=file]', SAMPLE_PDF);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.waitForTimeout(800);
  await page.getByRole('checkbox', { name: TAG }).check();
  await page.waitForTimeout(300);
  await pointers(page, [
    { label: '4a', at: sidebar('Documents'), side: 'inside' },
    { label: '4c', at: page.getByText('Acord80_Homeowners_App.pdf').first() },
    { label: '4d', at: page.getByRole('checkbox', { name: TAG }), side: 'left' },
    { label: '4e', at: page.getByRole('button', { name: 'Continue' }), side: 'left' },
  ]);
  await shot(page, 'upload-tags');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.waitForTimeout(800);
  const upload = page.getByRole('button', { name: /^Upload/ });
  if (await upload.count()) await upload.last().click();

  console.log('5. Wait for the extraction');
  let doc;
  for (let i = 0; i < 120; i++) {
    doc = ((await api(ctx.request, 'GET', `/v0/orgs/${ORG}/documents?limit=1`)).documents || [])[0];
    if (doc && /llm_completed|llm_failed/.test(doc.state)) break;
    await page.waitForTimeout(2000);
  }
  console.log('  state:', doc && doc.state);
  if (!doc || doc.state !== 'llm_completed') throw new Error('The extraction did not complete');
  await page.goto(`${O}docs/${doc.id}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);
  await page.getByText(NAME, { exact: true }).first().click(); // expand the prompt's result
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Expand all' }).first().click();
  await page.waitForTimeout(800);
  await pointers(page, [
    { label: '5a', at: sidebar('Documents'), side: 'inside' },
    { label: '5b', at: page.getByText(NAME, { exact: true }).first(), side: 'left' },
  ]);
  await shot(page, 'extraction');

  await browser.close();
  console.log('Done.');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
