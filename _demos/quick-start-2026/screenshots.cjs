#!/usr/bin/env node
// Captures the Quick Start screenshots (docs/quick-start.md) from a running DocRouter app.
//
// It signs in, empties the "Quick Start" organization (creating it if needed), then performs the steps in
// quick-start-steps.cjs: creates the tag, the schema and the prompt from the sample files in assets/files,
// uploads the ACORD 80 PDF with the tag, waits for the extraction and opens the document.
//
// Each step is one screenshot of the whole app window, at 2x, saved as WebP in assets/images/quick-start/.
// Before each capture the step's circles are drawn into the page, labelled like the guide's sub-steps
// (1a, 1b, ...) and sized so they show at 24px on the page, like the .substeps lists.
//
// See _demos/quick-start-2026/README.md for how to run it.

const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const lib = require('../tutorial-kit/lib.cjs');
const { quickStart } = require('./steps.cjs');

const OUT = process.env.OUT_DIR || path.join(lib.SITE, 'assets/images/quick-start');
const WIDTH = 1100; // app window width; the docs show the screenshots 768px wide (the docs-compact column)
const HEIGHT = 760;
const SCALE = 768 / WIDTH;

lib.requireLogin();
fs.mkdirSync(OUT, { recursive: true });

/** Performs the steps quickly; collects each step's circles and draws them for its screenshot. */
function screenshotDirector(page, org) {
  let marks = [];
  const count = async (kind) => ((await lib.api(page.context().request, 'GET', `/v0/orgs/${org}/${kind}`))[kind] || []).length;

  const perform = async (at, action) => {
    const el = at.first();
    if (action === 'click') return el.click();
    if (action.type !== undefined) return el.fill(action.type);
    if (action.paste !== undefined) return lib.pasteIntoEditor(page, action.paste);
    if (action.files !== undefined) return page.setInputFiles('input[type=file]', action.files);
    if (action.check) return el.check();
    if (action.pick !== undefined) {
      const label = (await el.locator('option').allTextContents()).find((t) => t.startsWith(action.pick));
      return el.selectOption({ label });
    }
    throw new Error('Unknown action ' + JSON.stringify(action));
  };

  return {
    page,
    org,
    async step(n, title) {
      console.log(`${n}. ${title}`);
      marks = [];
    },
    async act({ label, at, do: action, side, inShot = true, before }) {
      if (label && inShot) marks.push({ label, at, side });
      if (before) await before();
      await perform(at, action);
      await page.waitForTimeout(300);
    },
    async mark({ label, at, side }) {
      marks.push({ label, at, side });
    },
    async note() {},
    async shot(name) {
      await lib.scrollToTop(page);
      const items = [];
      for (const m of marks) {
        const box = await m.at.first().boundingBox();
        if (!box) throw new Error(`No element for circle ${m.label}`);
        items.push({ label: m.label, box, side: m.side });
      }
      await lib.drawPointers(page, items, 24 / SCALE, 6 / SCALE);
      await page.waitForTimeout(300);
      const png = path.join(OUT, name + '.png');
      const webp = path.join(OUT, name + '.webp');
      await page.screenshot({ path: png });
      execFileSync('cwebp', ['-quiet', '-q', '88', png, '-o', webp]);
      fs.unlinkSync(png);
      await lib.clearPointers(page);
      marks = [];
      console.log('  wrote', path.relative(lib.SITE, webp));
    },
    async done(check, message) {
      await page.waitForTimeout(1200);
      if (!(await check(count))) throw new Error(message);
    },
    async during(name, fn) {
      return fn();
    },
    async live() {},
    async tall(height) {
      await page.setViewportSize({ width: WIDTH, height: height || HEIGHT });
    },
  };
}

(async () => {
  const browser = await lib.chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
  const ctx = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 2,
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  // Dialog backdrops blur the page; turn that off so the controls behind a dialog stay readable.
  await ctx.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const s = document.createElement('style');
      s.textContent = '*, *::before, *::after { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }';
      document.head.appendChild(s);
    });
  });
  const page = await ctx.newPage();

  console.log('Sign in');
  await lib.signIn(page);
  const org = await lib.prepareOrg(ctx.request);
  await page.goto(`${lib.APP}/orgs/${org}/dashboard`, { waitUntil: 'networkidle' });

  await quickStart(screenshotDirector(page, org));

  await browser.close();
  console.log('Done.');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
