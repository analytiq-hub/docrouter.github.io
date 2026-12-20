// The tutorial recorder shared by the videos in _demos/: performs a tutorial's steps (the director API of
// ../quick-start-2026/steps.cjs) as a viewer can follow them, and records the app window as an MP4.
//
// A visible cursor moves to each control, text is typed, the sub-step's circle (1a, 1b, ...) shows next to
// the control and a caption in the app's header says what to do; stretches run through d.during('wait', …)
// play WAIT_SPEEDUP times faster. Title and end cards in the series design (cards.cjs) frame the video.
// The app window is 1280x720 at 1.5x, captured with Chrome's screencast (Playwright's recorder blurs text)
// and encoded with ffmpeg: 1920x1080, H.264, no sound.
//
//   recordTutorial({ out, title, end, setup, run, liveCaption })
//     title, end: { label, heading, sub } for the cards
//     setup(page, ctx): prepares the app and returns { org, path } (the page the video starts on)
//     run(d): the steps, given the director

const path = require('path');
const fs = require('fs');
const os = require('os');
const { execFileSync } = require('child_process');
const lib = require('./lib.cjs');
const { titleCard } = require('./cards.cjs');

const WIDTH = 1280;
const HEIGHT = 720;
const WAIT_SPEEDUP = 8; // how much faster the waits play
const TYPE_DELAY = 55; // ms per typed character

// --- overlays: cursor, caption, cards (injected into every page) -----------------------------------

function overlays() {
  const NAVY = '#1a2b4c';
  const install = () => {
    if (document.getElementById('qs-cursor')) return;
    const cursor = document.createElement('div');
    cursor.id = 'qs-cursor';
    cursor.innerHTML =
      '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2l15 11.5-6.6.9 3.9 7.6-2.9 1.4-3.8-7.6L4 20z" fill="#111827" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';
    Object.assign(cursor.style, {
      position: 'fixed', zIndex: 2147483647, pointerEvents: 'none', transform: 'translate(-3px,-2px)',
      left: (window.__qsX || -40) + 'px', top: (window.__qsY || -40) + 'px',
    });
    document.documentElement.appendChild(cursor);
    const ring = document.createElement('div');
    ring.id = 'qs-click';
    Object.assign(ring.style, {
      position: 'fixed', width: '28px', height: '28px', marginLeft: '-14px', marginTop: '-14px', borderRadius: '9999px',
      border: '2px solid #2563eb', opacity: '0', zIndex: 2147483646, pointerEvents: 'none', transition: 'opacity 300ms, transform 300ms',
    });
    document.documentElement.appendChild(ring);
    document.addEventListener('mousemove', (e) => {
      window.__qsX = e.clientX; window.__qsY = e.clientY;
      cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px';
    }, true);
    document.addEventListener('mousedown', (e) => {
      ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px';
      ring.style.transition = 'none'; ring.style.opacity = '1'; ring.style.transform = 'scale(0.6)';
      requestAnimationFrame(() => { ring.style.transition = 'opacity 400ms, transform 400ms'; ring.style.opacity = '0'; ring.style.transform = 'scale(1.4)'; });
    }, true);
  };

  window.__qsCaption = (label, text) => {
    let el = document.getElementById('qs-caption');
    if (!text) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('div');
      el.id = 'qs-caption';
      Object.assign(el.style, {
        position: 'fixed', top: '9px', left: '50%', transform: 'translateX(-50%)', zIndex: 2147483645, pointerEvents: 'none',
        display: 'flex', alignItems: 'center', gap: '10px', padding: '5px 16px 5px 6px', background: '#ffffff', borderRadius: '9999px',
        border: '1px solid #cbd5e1', font: `500 15px/1.2 Inter, system-ui, sans-serif`, color: NAVY, whiteSpace: 'nowrap',
      });
      document.documentElement.appendChild(el);
    }
    const circle = label
      ? `<span style="width:26px;height:26px;border-radius:9999px;border:1.1px solid #94a3b8;display:inline-flex;align-items:center;justify-content:center;font:600 13px/1 Inter,system-ui,sans-serif;color:${NAVY};flex-shrink:0">${label}</span>`
      : '<span style="width:4px"></span>';
    el.innerHTML = circle + `<span>${text}</span>`;
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
}

// --- recorder: Chrome screencast frames with timestamps --------------------------------------------

async function startRecorder(page) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qs-video-'));
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  const fast = []; // [start, end] times (seconds) to speed up
  let n = 0;
  cdp.on('Page.screencastFrame', (f) => {
    const file = path.join(dir, `${String(n++).padStart(6, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: WIDTH * 1.5, maxHeight: HEIGHT * 1.5, everyNthFrame: 1 });
  const now = () => Date.now() / 1000;
  return {
    now,
    fast,
    async stop(out) {
      await page.waitForTimeout(300);
      await cdp.send('Page.stopScreencast');
      await new Promise((r) => setTimeout(r, 300));
      // Frame durations from the timestamps; frames inside a "fast" stretch play WAIT_SPEEDUP times faster.
      const inFast = (t) => fast.some(([a, b]) => t >= a && t < b);
      let list = '';
      frames.forEach((f, i) => {
        const next = i + 1 < frames.length ? frames[i + 1].t : f.t + 2;
        let d = Math.max(next - f.t, 0.001);
        if (inFast(f.t)) d /= WAIT_SPEEDUP;
        list += `file '${f.file}'\nduration ${d.toFixed(4)}\n`;
      });
      list += `file '${frames[frames.length - 1].file}'\n`;
      const listFile = path.join(dir, 'frames.txt');
      fs.writeFileSync(listFile, list);
      console.log(`Encode ${frames.length} frames`);
      execFileSync('ffmpeg', [
        '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', listFile,
        '-vf', 'fps=30,scale=1920:1080:flags=lanczos,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-movflags', '+faststart', out,
      ]);
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

// --- the director ----------------------------------------------------------------------------------

function videoDirector(page, org, rec, { liveCaption = '' } = {}) {
  let pos = { x: 640, y: 400 };
  const count = async (kind) => ((await lib.api(page.context().request, 'GET', `/v0/orgs/${org}/${kind}`))[kind] || []).length;
  const caption = (label, text) => page.evaluate(([l, t]) => window.__qsCaption && window.__qsCaption(l, t), [label || '', text || '']);

  async function moveTo(x, y) {
    const steps = Math.max(12, Math.min(40, Math.round(Math.hypot(x - pos.x, y - pos.y) / 18)));
    for (let i = 1; i <= steps; i++) {
      const k = i / steps;
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; // ease in-out
      await page.mouse.move(pos.x + (x - pos.x) * e, pos.y + (y - pos.y) * e);
      await page.waitForTimeout(12);
    }
    pos = { x, y };
  }

  async function perform(el, action) {
    if (action === 'click') return el.click();
    if (action === 'dblclick') return el.dblclick();
    if (action.dragTo !== undefined) {
      // Drag from the element (the cursor is already on it) to the target, with the cursor visible.
      const a = await el.boundingBox();
      const t = await action.dragTo.first().boundingBox();
      await moveTo(a.x + a.width / 2, a.y + a.height / 2);
      await page.mouse.down();
      await moveTo(t.x + t.width / 2, t.y + t.height / 2);
      await page.waitForTimeout(150);
      return page.mouse.up();
    }
    if (action.type !== undefined) {
      await el.click();
      await el.fill('');
      return el.pressSequentially(action.type, { delay: action.delay || TYPE_DELAY });
    }
    if (action.press !== undefined) return el.press(action.press);
    if (action.paste !== undefined) return lib.pasteIntoEditor(page, action.paste);
    if (action.files !== undefined) return page.setInputFiles('input[type=file]', action.files);
    if (action.check) return el.check();
    if (action.pick !== undefined) {
      const label = (await el.locator('option').allTextContents()).find((t) => t.startsWith(action.pick));
      return el.selectOption({ label });
    }
    throw new Error('Unknown action ' + JSON.stringify(action));
  }

  return {
    page,
    org,
    async step(n, title) {
      console.log(`${n}. ${title}`);
      await caption(String(n), `Step ${n}: ${title}`);
      await page.waitForTimeout(1800);
    },
    async act({ label, text, at, do: action, side, before }) {
      const el = at.first();
      if (text) await caption(label, text);
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      const box = await el.boundingBox();
      if (box) {
        await moveTo(box.x + Math.min(box.width / 2, 120), box.y + box.height / 2);
        // No room on the right (a button at the window's edge): put the circle on the left.
        let where = side || 'right';
        if (where === 'right' && box.x + box.width + 7 + 28 > WIDTH - 4) where = 'left';
        if (label) await lib.drawPointers(page, [{ label, box, side: where }], 28, 7);
      }
      await page.waitForTimeout(label ? 700 : 350);
      if (before) await before();
      await perform(el, action);
      await page.waitForTimeout(700);
      await lib.clearPointers(page);
    },
    async mark() {},
    async note(text) {
      await caption('', text);
      await page.waitForTimeout(800);
    },
    async shot() {
      await page.waitForTimeout(1200);
    },
    async done(check, message) {
      await page.waitForTimeout(1500);
      if (!(await check(count))) throw new Error(message);
    },
    async during(name, fn) {
      const start = rec.now();
      try {
        return await fn();
      } finally {
        if (name === 'wait') rec.fast.push([start, rec.now()]);
      }
    },
    async live(text) {
      await page.reload({ waitUntil: 'networkidle' });
      await page.mouse.move(pos.x, pos.y);
      if (text || liveCaption) await caption('', text || liveCaption);
    },
    async caption(label, text) {
      await caption(label, text);
    },
    moveTo,
    async tall() {},
  };
}

// --- record a tutorial -----------------------------------------------------------------------------

async function recordTutorial({ out, title, end, setup, run, liveCaption }) {
  lib.requireLogin();
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const browser = await lib.chromium.launch({
    channel: process.env.BROWSER_CHANNEL || 'chrome',
    args: ['--force-device-scale-factor=1.5'], // the screencast ignores emulated scale; this one it keeps
  });
  try {
    const ctx = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await ctx.newPage();
    console.log('Sign in');
    await lib.signIn(page);
    const { org, path: start } = await setup(page, ctx);
    await ctx.addInitScript(overlays);
    await page.goto(lib.APP + start, { waitUntil: 'networkidle' });
    await page.evaluate(overlays);
    await page.mouse.move(640, 400);

    // Full-screen title cards in the series design (cards.cjs), scaled from 1920x1080 to the window.
    const card = (html) =>
      page.evaluate((h) => {
        let el = document.getElementById('qs-card');
        if (!h) return el && el.remove();
        if (!el) {
          el = document.createElement('div');
          el.id = 'qs-card';
          Object.assign(el.style, { position: 'fixed', inset: '0', zIndex: 2147483647, overflow: 'hidden', background: '#1a2b4c' });
          document.documentElement.appendChild(el);
        }
        el.innerHTML = h;
        el.querySelector('.qs-stage').style.transform = `scale(${innerWidth / 1920})`;
        // Shrink a long title until it fits the card, like the poster builder does.
        const h1 = el.querySelector('h1');
        let size = 108;
        while (h1 && h1.scrollWidth > 1640 && size > 40) h1.style.fontSize = (size -= 2) + 'px';
      }, html);
    await card(titleCard(title));
    await page.waitForTimeout(800); // fonts and background decode before the first frame
    const rec = await startRecorder(page);
    await page.waitForTimeout(3500);
    await card(null);

    await run(videoDirector(page, org, rec, { liveCaption }));

    await page.evaluate(() => window.__qsCaption && window.__qsCaption(null));
    await page.waitForTimeout(2500);
    await card(titleCard(end));
    await page.waitForTimeout(4000);
    await rec.stop(out);
    console.log('Wrote', out);
  } finally {
    await browser.close();
  }
}

module.exports = { recordTutorial, WIDTH, HEIGHT };
