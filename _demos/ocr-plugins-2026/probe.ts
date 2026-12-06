// Dev helper (not part of a run): sign in, visit the screens the story uses, screenshot each, and
// print what the API says about the team's OCR engines and prompts. Output in out/probe/.
//
//   node probe.ts

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'out', 'probe');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'http://localhost:5173';
const TEAM = process.env.DEMO_TEAM_ID ?? '01a1f0f5-f296-77bb-ad4a-8212f428a2ff';

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  defaultViewport: { width: 1920, height: 1080 },
});
const page = await browser.newPage();
page.setDefaultTimeout(20000);
const api = (p: string) =>
  page.evaluate(async (u: string) => {
    const r = await fetch(u, { credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } });
    return { status: r.status, body: r.ok ? await r.json() : await r.text() };
  }, `/api${p}`);

try {
  await page.goto(`${BASE}/auth/signin`, { waitUntil: 'networkidle2' });
  await page.type('#email', process.env.DEMO_EMAIL ?? 'admin');
  await page.type('#password', process.env.DEMO_PASSWORD ?? 'admin');
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('button[type=submit]')]);
  console.log('signed in:', page.url());

  const team = await api(`/v0/account/teams?team_id=${TEAM}`);
  const t = (team.body as any).teams?.[0] ?? team.body;
  console.log('ocr engines:', JSON.stringify((t.ocr_catalog?.engines ?? []).map((e: any) => [e.mode, e.label])));
  console.log('ocr config mode:', t.ocr_config?.mode, 'rules:', JSON.stringify(t.ocr_config?.rules));
  const engines = await api(`/v0/teams/${TEAM}/ocr/plugin-engines`);
  console.log('plugin engines:', JSON.stringify(engines.body));
  const prompts = await api(`/v0/teams/${TEAM}/prompts?limit=20`);
  console.log('prompts:', JSON.stringify(prompts.body).slice(0, 800));
  const docs = await api(`/v0/teams/${TEAM}/documents?limit=10&name_search=scan`);
  console.log('docs:', JSON.stringify(docs.body).slice(0, 600));

  const shots: [string, string][] = [
    ['documents', `/teams/${TEAM}/documents`],
    ['system-plugins', '/settings/account/plugins'],
    ['team-plugins', `/settings/teams/${TEAM}/plugins`],
    ['team-ocr', `/settings/teams/${TEAM}/ocr`],
  ];
  for (const [name, url] of shots) {
    await page.goto(BASE + url, { waitUntil: 'networkidle2' });
    await new Promise((r) => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(OUT, `${name}.png`) });
    console.log('shot', name);
  }
} finally {
  await browser.close();
}
