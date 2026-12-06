// OCR plugins demo runner: drives the doc-orchestrator UI from steps.yaml. Ported from doc-router's
// Datos 2026 demo runner (tests-ui/demo/datos-2026/run-demo.ts), with this demo's actions.
//
//   node run-demo.ts                  # live, visible browser window
//   node run-demo.ts --record         # headless, records out/demo-<ts>.webm + timeline
//   node run-demo.ts --headless --shots          # headless, a screenshot after every step (dry run)
//   node run-demo.ts --only 9-12 --headless --shots   # a range of steps (debugging)
//   node run-demo.ts --reset          # run reset.ts first, in the same browser
//
// Run `node reset.ts` before each take (or pass --reset). Then `node postprocess.ts out/demo-<ts>.webm`.

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import type { Browser, ElementHandle, Page } from 'puppeteer-core';
import { api, cfg, doc, docsNamed, HERE, launch, local, log, OUT, open, signIn, sleep, teamId } from './lib.ts';
import type { Action } from './lib.ts';
import { OVERLAY_JS } from './overlay.ts';
import { FIT_TITLE_JS, imageCardHtml, titleCardHtml } from './cards.ts';
import type { TitleCard } from './cards.ts';
import { reset } from './reset.ts';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const RECORD = flag('record');
const SHOTS = flag('shots');
const HEADLESS = RECORD || flag('headless');
const range = (() => {
  if (opt('only')) {
    const [a, b] = opt('only')!.split('-').map(Number);
    return [a, b ?? a];
  }
  return [Number(opt('from') ?? 0), Infinity];
})();

const vars: Record<string, string> = { register_arn: cfg.register_arn };
const fill = (s: string) =>
  s.replace(/\{(\w+)\}/g, (_, k) => {
    if (!(k in vars)) throw new Error(`Unknown template variable {${k}}`);
    return vars[k];
  });

/** The scan under the name chapter 5 uploads it as (the browser's file chooser takes the file's name). */
function uploadFile(): string {
  const file = path.join(OUT, 'upload', cfg.upload_name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.copyFileSync(local(cfg.scan), file);
  return file;
}

/** The diagram card PNGs, rendered if missing. */
function ensureCards() {
  if ([0, 1, 2, 3].every((n) => fs.existsSync(path.join(OUT, `diagram-card-${n}.png`)))) return;
  log('rendering the diagram card');
  const r = spawnSync(path.join(HERE, 'render-diagram-card.sh'), { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('render-diagram-card.sh failed');
}

class Demo {
  page!: Page;
  browser!: Browser;
  team = '';
  caption = { part: '', text: '', compress: false };
  cursor = { x: 960, y: 540 };
  t0 = 0;
  timeline: { step: number; part: string; caption: string; start: number; end: number; waits: [number, number][] }[] = [];
  currentWaits: [number, number][] = [];

  now() {
    return (Date.now() - this.t0) / 1000;
  }

  async launch() {
    ({ browser: this.browser, page: this.page } = await launch(HEADLESS));
    await this.page.evaluateOnNewDocument(OVERLAY_JS);
  }

  async prepare(signedIn = false) {
    if (!signedIn) await signIn(this.page);
    this.team = await teamId(this.page);
    vars.team = this.team;
    for (const [key, copy] of Object.entries(cfg.copies) as [string, any][]) {
      const found = await docsNamed(this.page, this.team, copy.name);
      if (!found.length) throw new Error(`No document ${copy.name}: run node reset.ts`);
      vars[`doc_${key}`] = found[0].id;
    }
  }

  async setCaption(c: Partial<typeof this.caption>) {
    Object.assign(this.caption, c);
    await this.page.evaluate((cap) => (window as any).__demo?.caption(cap), this.caption).catch(() => {});
  }

  /** Mark a slow wait: shown as "sped up" while recording, and logged for postprocess. */
  async compressed<T>(fn: () => Promise<T>): Promise<T> {
    const start = this.now();
    if (RECORD) await this.setCaption({ compress: true });
    try {
      return await fn();
    } finally {
      if (RECORD) await this.setCaption({ compress: false });
      this.currentWaits.push([start, this.now()]);
    }
  }

  // ------------------------------------------------ element finding

  async findByText(selector: string, text: string, o: { exact?: boolean; all?: boolean; timeout?: number } = {}): Promise<ElementHandle<Element>[]> {
    const exact = o.exact ?? true;
    const deadline = Date.now() + (o.timeout ?? 20) * 1000;
    while (Date.now() < deadline) {
      const hits: ElementHandle<Element>[] = [];
      for (const h of await this.page.$$(selector)) {
        const ok = await h.evaluate(
          (el, t, ex) => {
            const e = el as HTMLElement;
            if (!e.offsetParent && getComputedStyle(e).position !== 'fixed') return false;
            const s = (e.innerText || e.textContent || '').trim();
            return ex ? s === t : s.includes(t);
          },
          text,
          exact,
        );
        if (ok) hits.push(h);
        if (ok && !o.all) return hits;
      }
      if (hits.length) return hits;
      await sleep(250);
    }
    throw new Error(`No visible ${selector} with text "${text}"`);
  }

  async resolve(a: Action): Promise<ElementHandle<Element>> {
    if (a.text) {
      const sel = a.selector ? fill(a.selector) : 'a,button,[role=tab],[role=menuitem],label,span,div';
      const hits = await this.innermost(await this.findByText(sel, fill(a.text), { exact: a.exact ?? true, all: true, timeout: a.timeout }));
      return a.first ? hits[0] : hits[hits.length - 1];
    }
    return (await this.page.waitForSelector(fill(a.selector), { visible: true }))!;
  }

  async innermost(els: ElementHandle<Element>[]) {
    if (els.length < 2) return els;
    const keep: number[] = await this.page.evaluate(
      (...nodes: Element[]) => nodes.map((n, i) => (nodes.some((o) => o !== n && n.contains(o)) ? -1 : i)).filter((i) => i >= 0),
      ...els,
    );
    return keep.length ? keep.map((i) => els[i]) : els;
  }

  async moveCursorTo(el: ElementHandle<Element>) {
    await el.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior }));
    const box = await el.boundingBox();
    if (!box) return null;
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2;
    this.cursor = { x, y };
    await this.page.evaluate(
      (x, y) => {
        (window as any).__demoCursor = { x, y };
        (window as any).__demo?.cursor(x, y, false);
      },
      x,
      y,
    );
    await sleep(500);
    return { x, y };
  }

  async click(el: ElementHandle<Element>) {
    const pt = await this.moveCursorTo(el);
    await this.page.evaluate((x, y) => (window as any).__demo?.cursor(x, y, true), this.cursor.x, this.cursor.y);
    if (pt) await this.page.mouse.click(pt.x, pt.y);
    else await el.click();
    await this.page.evaluate((x, y) => (window as any).__demo?.cursor(x, y, false), this.cursor.x, this.cursor.y);
    await sleep(400);
  }

  async highlight(els: ElementHandle<Element>[], ms: number) {
    await els[els.length - 1]?.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    await sleep(700);
    const rects = [];
    for (const el of els) {
      const b = await el.boundingBox();
      if (b && b.width > 0) rects.push({ x: b.x, y: b.y, w: b.width, h: b.height });
    }
    if (rects.length) await this.page.evaluate((r, m) => (window as any).__demo?.highlight(r, m), rects, ms);
    await sleep(Math.min(ms, 2500));
  }

  async goto(url: string) {
    await open(this.page, url);
    await this.setCaption({});
  }

  /** A full-screen card (title or image); the overlay is mounted again on the new document. */
  async card(html: string, fitTitle = false) {
    await this.page.goto('about:blank');
    await this.page.setContent(html);
    await this.page.evaluate(() => document.fonts.ready);
    if (fitTitle) await this.page.evaluate(FIT_TITLE_JS);
    await this.page.evaluate(() => {
      delete (window as any).__demo;
    });
    await this.page.evaluate(OVERLAY_JS);
    await this.page.evaluate(() => {
      const c = document.getElementById('__demo_cursor');
      if (c) c.style.display = 'none';
    });
    await this.setCaption({});
  }

  // ------------------------------------------------ actions

  async run(a: Action) {
    const [name, arg] = Object.entries(a)[0] as [string, any];
    const p = this.page;
    switch (name) {
      case 'goto':
        return this.goto(fill(arg));
      case 'pause':
        return sleep(Number(arg) * 1000);
      case 'click':
        return this.click(await this.resolve(arg));
      case 'type': {
        const el = await this.resolve({ selector: arg.selector });
        await this.click(el);
        await el.type(fill(arg.text), { delay: arg.delay ?? 28 });
        return sleep(400);
      }
      case 'press':
        await p.keyboard.press(arg);
        return sleep(500);
      case 'wait_for': {
        const timeout = (arg.timeout ?? 20) * 1000;
        if (!arg.text) return p.waitForSelector(fill(arg.selector), { visible: true, timeout });
        return p.waitForFunction((t: string) => document.body.innerText.includes(t), { timeout }, fill(arg.text));
      }
      case 'highlight': {
        const els = arg.text
          ? await this.innermost(await this.findByText(arg.selector ?? '*', fill(arg.text), { exact: !arg.contains, all: !!arg.all }))
          : [await this.resolve({ selector: arg.selector })];
        return this.highlight(arg.all ? els : els.slice(-1), arg.ms ?? 2500);
      }
      case 'title_card':
        return this.card(titleCardHtml(arg as TitleCard), true);
      case 'image_card':
        return this.card(imageCardHtml(local(arg)));
      case 'show_boxes': {
        // The switch is off until the result's boxes are wanted; a plugin's are made when first asked.
        // `#ocr-bounding-boxes` is the switch's hidden input: the visible switch is its [role=switch]
        // sibling, and the label turns it on.
        const label = (await p.waitForSelector('label[for=ocr-bounding-boxes]', { visible: true }))!;
        const on = await label.evaluate((l) => l.parentElement?.querySelector('[role=switch]')?.getAttribute('aria-checked') === 'true');
        if (!on) await this.click(label);
        await this.compressed(() =>
          p.waitForFunction(() => !document.body.innerText.includes('Bounding boxes (being prepared)'), { timeout: 120000 }),
        );
        return sleep(1500);
      }
      case 'ocr_form': {
        await this.click(await this.resolve({ selector: '[aria-label="Form of the OCR"]' }));
        await this.click(await this.resolve({ selector: '[role=option]', text: arg }));
        return sleep(2000);
      }
      case 'upload': {
        const input = (await p.waitForSelector('[role=dialog] input[type=file]'))! as ElementHandle<HTMLInputElement>;
        await input.uploadFile(arg.file === 'upload' ? uploadFile() : local(arg.file));
        return sleep(1200);
      }
      case 'wait_upload':
        // The dialog closes by itself once every file is uploaded (it stays open on a failure).
        await this.compressed(() => p.waitForFunction(() => !document.querySelector('[role=dialog]'), { timeout: 120000 }));
        return sleep(1500);
      case 'open_upload': {
        const deadline = Date.now() + 60000;
        while (Date.now() < deadline) {
          const found = await docsNamed(p, this.team, cfg.upload_name);
          if (found.length) {
            vars.upload = found[0].id;
            return this.goto(`/teams/${this.team}/documents/${vars.upload}`);
          }
          await sleep(1000);
        }
        throw new Error(`Uploaded document ${cfg.upload_name} not found`);
      }
      case 'wait_extraction':
        return this.compressed(async () => {
          const deadline = Date.now() + (arg.timeout ?? 900) * 1000;
          while (Date.now() < deadline) {
            // {prompts: [{name, result: {status, error, ...} | null}]}: one entry per prompt of its tags.
            const r = await api(p, 'GET', `/v0/teams/${this.team}/llm/results/${vars.upload}`);
            const items: any[] = (r.prompts ?? []).map((x: any) => x.result).filter(Boolean);
            if (items.some((x) => x.status === 'completed')) {
              await p.reload({ waitUntil: 'networkidle2' });
              await this.setCaption({});
              return;
            }
            const failed = items.find((x) => x.status === 'failed');
            if (failed) throw new Error(`Extraction failed: ${failed.error ?? ''}`);
            await sleep(5000);
          }
          throw new Error('Extraction did not finish');
        });
      default:
        throw new Error(`Unknown action '${name}'`);
    }
  }

  async runSteps() {
    for (const [i, step] of doc.steps.entries()) {
      if (i < range[0] || i > range[1]) continue;
      const start = this.now();
      this.currentWaits = [];
      log(`step ${i} [${step.part}] ${step.caption.slice(0, 70)}…`);
      await this.setCaption({ part: step.part, text: step.caption });
      for (const a of step.actions ?? []) {
        try {
          await this.run(a);
        } catch (e) {
          log(`  FAILED ${JSON.stringify(a)}: ${(e as Error).message}`);
          await this.page.screenshot({ path: path.join(OUT, `fail-step${i}.png`) }).catch(() => {});
          throw e;
        }
      }
      // Keep the caption up long enough to read, not counting compressed waits.
      const waited = this.currentWaits.reduce((s, [a, b]) => s + (b - a), 0);
      const minRead = step.caption.split(/\s+/).length / (cfg.reading_words_per_second ?? 3);
      const shown = this.now() - start - waited;
      await sleep(Math.max(step.hold ?? 0, minRead - shown, 0) * 1000);
      if (SHOTS) await this.page.screenshot({ path: path.join(OUT, 'shots', `step-${String(i).padStart(2, '0')}.png`) });
      this.timeline.push({ step: i, part: step.part, caption: step.caption, start, end: this.now(), waits: this.currentWaits });
    }
  }
}

const demo = new Demo();
fs.mkdirSync(path.join(OUT, 'shots'), { recursive: true });
ensureCards();
await demo.launch();
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
try {
  if (flag('reset')) {
    await signIn(demo.page);
    await reset(demo.page);
  }
  await demo.prepare(flag('reset'));
  let recorder: Awaited<ReturnType<Page['screencast']>> | undefined;
  if (RECORD) {
    await demo.page.goto('about:blank');
    recorder = await demo.page.screencast({ path: path.join(OUT, `demo-${stamp}.webm`) as `${string}.webm`, fps: 30, quality: 20 });
  }
  demo.t0 = Date.now();
  await demo.runSteps();
  await recorder?.stop();
  const tl = path.join(OUT, `demo-${stamp}.timeline.json`);
  fs.writeFileSync(tl, JSON.stringify({ compress_speed: cfg.compress_speed, steps: demo.timeline }, null, 1));
  log(`done in ${demo.now().toFixed(0)}s${RECORD ? ` -> out/demo-${stamp}.webm (+ timeline); run: node postprocess.ts out/demo-${stamp}.webm` : ''}`);
} finally {
  await demo.browser.close();
}
