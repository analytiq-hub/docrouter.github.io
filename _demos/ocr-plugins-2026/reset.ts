// Put the team in the demo's starting state, through the app's API as the demo user:
//   - the tags `estimate` and `scanned`;
//   - the schema and prompt chapter 5's extraction runs (on the tag `estimate`);
//   - the team's OCR settings: the default engine and the rules by tag;
//   - the documents a take leaves deleted, then one copy of the scan per engine, uploaded without tags
//     and read by that engine (the GPU functions start here, so the take does not wait for them).
// Changes nothing else in the team. Run before every take:
//
//   node reset.ts

import { api, cfg, docsNamed, launch, local, log, signIn, sleep, teamId, upload } from './lib.ts';
import type { Page } from 'puppeteer-core';

type Engines = Record<string, string>; // name on the Plugins page (or "textract") -> OCR mode

async function ensureTags(page: Page, team: string): Promise<Record<string, string>> {
  const byName = async () =>
    Object.fromEntries(((await api(page, 'GET', `/v0/teams/${team}/tags?skip=0&limit=1000`)).tags ?? []).map((t: any) => [t.name, t.id]));
  const have = await byName();
  for (const tag of cfg.tags) {
    if (have[tag.name]) continue;
    await api(page, 'POST', `/v0/teams/${team}/tags`, tag);
    log(`tag ${tag.name}: created`);
  }
  return byName();
}

/** The demo's schema and prompt, made again from steps.yaml every time (a change there applies). */
async function ensurePrompt(page: Page, team: string, tags: Record<string, string>) {
  const prompts = (await api(page, 'GET', `/v0/teams/${team}/prompts?skip=0&limit=100`)).prompts ?? [];
  for (const p of prompts.filter((p: any) => p.name === cfg.prompt.name)) {
    await api(page, 'DELETE', `/v0/teams/${team}/prompts/${p.prompt_id ?? p.id}`);
  }
  const schemas = (await api(page, 'GET', `/v0/teams/${team}/schemas?skip=0&limit=100`)).schemas ?? [];
  for (const s of schemas.filter((s: any) => s.name === cfg.schema.name)) {
    await api(page, 'DELETE', `/v0/teams/${team}/schemas/${s.schema_id ?? s.id}`);
  }
  const schema = await api(page, 'POST', `/v0/teams/${team}/schemas`, {
    name: cfg.schema.name,
    response_format: { type: 'json_schema', json_schema: cfg.schema.json_schema },
  });
  await api(page, 'POST', `/v0/teams/${team}/prompts`, {
    name: cfg.prompt.name,
    content: cfg.prompt.content,
    schema_id: schema.schema_id ?? schema.id,
    schema_version: schema.schema_version ?? schema.version,
    tag_ids: [tags[cfg.prompt.tag]],
    model: cfg.prompt.model,
  });
  log(`schema ${cfg.schema.name} and prompt ${cfg.prompt.name}: made from steps.yaml`);
}

async function engines(page: Page, team: string): Promise<Engines> {
  const r = await api(page, 'GET', `/v0/teams/${team}/ocr/plugin-engines`);
  const out: Engines = { textract: 'textract' };
  for (const e of r.engines ?? []) out[e.name] = e.mode;
  return out;
}

async function setOcr(page: Page, team: string, tags: Record<string, string>, modes: Engines) {
  const r = await api(page, 'GET', `/v0/account/teams?team_id=${team}`);
  const current = (r.teams?.[0] ?? r).ocr_config ?? {};
  const mode = (name: string) => {
    if (!modes[name]) throw new Error(`No OCR engine '${name}' in the team (Plugins page)`);
    return modes[name];
  };
  const ocr_config = {
    ...current,
    mode: mode(cfg.ocr.default),
    rules: cfg.ocr.rules.map((rule: any) => ({ tag_id: tags[rule.tag], mode: mode(rule.engine), features: [] })),
  };
  await api(page, 'PUT', `/v0/account/teams/${team}`, { ocr_config });
  log(`OCR settings: default ${cfg.ocr.default}; ${cfg.ocr.rules.map((x: any) => `${x.tag} -> ${x.engine}`).join(', ')}`);
}

async function deleteDemoDocs(page: Page, team: string) {
  const names = [...Object.values(cfg.copies).map((c: any) => c.name), cfg.upload_name];
  for (const name of names) {
    for (const d of await docsNamed(page, team, name)) {
      await api(page, 'DELETE', `/v0/teams/${team}/documents/${d.id}`);
      log(`deleted ${name}`);
    }
  }
}

async function waitOcr(page: Page, team: string, id: string, label: string, timeoutMin = 30) {
  const deadline = Date.now() + timeoutMin * 60_000;
  let last = '';
  while (Date.now() < deadline) {
    const d = await api(page, 'GET', `/v0/teams/${team}/documents/${id}?include_content=false`);
    const status = `${d.ocr_status ?? '-'} ${d.status_detail ?? ''}`.trim();
    if (status !== last) log(`  ${label}: ${status}`);
    last = status;
    if (d.ocr_status === 'completed') return;
    if (d.ocr_status === 'failed') throw new Error(`${label}: OCR failed (${d.state_error ?? d.status_detail ?? ''})`);
    await sleep(10_000);
  }
  throw new Error(`${label}: OCR not done in ${timeoutMin} minutes`);
}

async function readCopies(page: Page, team: string, modes: Engines) {
  const started: [string, string][] = [];
  for (const [key, copy] of Object.entries(cfg.copies) as [string, any][]) {
    const up = await upload(page, team, local(cfg.scan), copy.name);
    const id = up.document?.document_id ?? up.documents?.[0]?.document_id;
    if (!id) throw new Error(`upload ${copy.name}: no id in ${JSON.stringify(up).slice(0, 200)}`);
    const mode = modes[copy.engine];
    if (!mode) throw new Error(`No OCR engine '${copy.engine}' in the team`);
    await api(page, 'POST', `/v0/teams/${team}/ocr/run/${id}?mode=${encodeURIComponent(mode)}&force=true`);
    log(`${copy.name}: uploaded, OCR with ${copy.engine}`);
    started.push([key, id]);
  }
  for (const [key, id] of started) await waitOcr(page, team, id, cfg.copies[key].name);
}

export async function reset(page: Page) {
  const team = await teamId(page);
  const tags = await ensureTags(page, team);
  await ensurePrompt(page, team, tags);
  const modes = await engines(page, team);
  await setOcr(page, team, tags, modes);
  await deleteDemoDocs(page, team);
  await readCopies(page, team, modes);
  log('reset done');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { browser, page } = await launch(true);
  try {
    await signIn(page);
    await reset(page);
  } finally {
    await browser.close();
  }
}
