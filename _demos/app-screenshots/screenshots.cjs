#!/usr/bin/env node
// App screenshots for docs pages other than Quick Start, from a running DocRouter app:
//
//   rest-api-token.webp          REST API: Settings > Organization > API tokens, the Generate dialog
//   configuration-agent.webp     Configuration Agent: the Chat tab, a request, and a change waiting for approval
//   extraction-results.webp      Home page and How It Works (_includes/user-experience-widget.html): a document
//                                next to its extraction results, no circles
//
// Written to assets/images/ (WebP, 2x). The first two carry circles labelled like their page's lettered
// sub-steps (.substeps), drawn as in ../quick-start-2026.
//
// They use the Quick Start organization as ../quick-start-2026/screenshots.cjs leaves it (the ACORD 80
// application uploaded and extracted): run that first. See README.md.

const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const lib = require('../quick-start-2026/lib.cjs');

const OUT = process.env.OUT_DIR || path.join(lib.SITE, 'assets/images');
const ORG_NAME = process.env.DOCROUTER_ORG_NAME || 'Quick Start';
const AGENT_REQUEST =
  "Create a schema for this form with the applicant's name and mailing address, and a prompt that uses it.";
const only = (process.env.ONLY || '').split(',').filter(Boolean);
const want = (name) => !only.length || only.includes(name);

lib.requireLogin();

/** Draw the circles ({ label, at, side }), capture the window to OUT/<name>.webp, clear them. */
async function capture(page, name, marks = [], { shownWidth = 768, keepScroll = false } = {}) {
  const scale = shownWidth / page.viewportSize().width;
  if (!keepScroll) await lib.scrollToTop(page);
  const items = [];
  for (const m of marks) {
    const box = await m.at.first().boundingBox();
    if (!box) throw new Error(`No element for circle ${m.label}`);
    items.push({ label: m.label, box, side: m.side });
  }
  if (items.length) await lib.drawPointers(page, items, 24 / scale, 6 / scale);
  await page.waitForTimeout(400);
  const png = path.join(OUT, name + '.png');
  const webp = path.join(OUT, name + '.webp');
  await page.screenshot({ path: png });
  execFileSync('cwebp', ['-quiet', '-q', '88', png, '-o', webp]);
  fs.unlinkSync(png);
  await lib.clearPointers(page);
  console.log('  wrote', path.relative(lib.SITE, webp));
}

(async () => {
  const browser = await lib.chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 760 }, deviceScaleFactor: 2 });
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

  const { organizations } = await lib.api(ctx.request, 'GET', '/v0/account/organizations?limit=100');
  const org = organizations.find((o) => o.name === ORG_NAME);
  const doc = org && ((await lib.api(ctx.request, 'GET', `/v0/orgs/${org.id}/documents?limit=1`)).documents || [])[0];
  if (!doc || doc.state !== 'llm_completed') {
    throw new Error(`No extracted document in "${ORG_NAME}": run ../quick-start-2026/screenshots.cjs first.`);
  }
  // The settings pages act on the organization last opened in the app.
  await page.goto(`${lib.APP}/orgs/${org.id}/dashboard`, { waitUntil: 'networkidle' });

  if (want('rest-api')) {
    console.log('REST API: organization token');
    await page.goto(`${lib.APP}/settings/user/developer/organization-access-tokens`, { waitUntil: 'networkidle' });
    const navItem = page.locator('nav a').filter({ hasText: /^\s*API tokens\s*$/ });
    const generate = page.locator('button').filter({ hasText: /Generate organization token/ });
    await generate.click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Comment').fill('n8n integration');
    await dialog.getByText('Generate organization token', { exact: true }).click(); // blur
    await capture(page, 'rest-api-token', [
      { label: '1b', at: navItem, side: 'inside' },
      { label: '1c', at: generate, side: 'right' },
      { label: '1d', at: dialog.getByLabel('Comment'), side: 'left' },
      { label: '1e', at: dialog.getByRole('button', { name: 'Generate' }) },
    ]);
    await dialog.getByRole('button', { name: 'Cancel' }).click(); // no token is created
  }

  if (want('configuration-agent')) {
    console.log('Configuration Agent: a change waiting for approval');
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.goto(`${lib.APP}/orgs/${org.id}/docs/${doc.id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
    const chatTab = page.getByText('Chat', { exact: true }).first();
    await chatTab.click();
    await page.waitForTimeout(1000);
    // Start from a new thread: the thread button opens a list whose first item is New chat (it closes on a
    // click inside or outside it, not on Escape).
    const threads = page.locator('button').filter({ hasText: /New chat|now|ago/ }).first();
    if (await threads.count()) {
      await threads.click();
      await page.waitForTimeout(400);
      await page.locator('button').filter({ hasText: /New chat/ }).last().click();
      await page.waitForTimeout(400);
    }
    const box = page.getByPlaceholder(/Message the agent/);
    await box.fill(AGENT_REQUEST);
    await box.press('Enter');
    console.log('  waiting for the agent to propose a change…');
    const approve = page.getByRole('button', { name: /^Approve/ }).first();
    await approve.waitFor({ state: 'visible', timeout: 240000 });
    await page.waitForTimeout(1500);
    // Make sure the thread list is closed: a click outside it (on the empty top bar) closes it.
    if (await page.getByText('Today', { exact: true }).isVisible().catch(() => false)) {
      await page.mouse.click(700, 28);
      await page.waitForTimeout(300);
    }
    await approve.scrollIntoViewIfNeeded();
    await capture(
      page,
      'configuration-agent',
      [
        { label: '1b', at: chatTab, side: 'right' },
        { label: '2a', at: box, side: 'left' },
        { label: '3a', at: approve, side: 'left' },
      ],
      { keepScroll: true },
    );
    await page.setViewportSize({ width: 1100, height: 760 });
  }

  if (want('extraction-results')) {
    console.log('Home page: extraction results');
    await page.setViewportSize({ width: 1280, height: 692 }); // the shape of docrouter/flow.png, shown beside it
    await page.goto(`${lib.APP}/orgs/${org.id}/docs/${doc.id}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
    await page.getByText('Extraction', { exact: true }).first().click();
    await page.waitForTimeout(500);
    await page.getByText('ACORD clearance search', { exact: true }).first().click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Expand all' }).first().click();
    await page.waitForTimeout(800);
    await capture(page, 'extraction-results', [], { shownWidth: 640 });
  }

  await browser.close();
  console.log('Done.');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
