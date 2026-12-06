// Full-screen cards in the series design (the video poster's background, fonts and logo, from this
// repository's _brand/): title cards, adapted from doc-router's Datos 2026 demo
// (tests-ui/demo/datos-2026/title-card.ts), and image cards (a rendered PNG, e.g. the diagram card).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BRAND = path.resolve(HERE, '../../_brand');

export type TitleCard = { label?: string; heading: string; sub?: string };

const dataUri = (file: string, mime: string) => {
  if (!fs.existsSync(file)) throw new Error(`Missing asset ${file}`);
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
};

/** Cards are laid out on a 1920x1080 stage, scaled to fit the window and centred: a full-screen window on a
 *  laptop (1512x982 on a 14" MacBook) is smaller than the design, and would crop it otherwise. */
const FIT_STAGE = `<script>
  const fit = () => { const s = document.querySelector('.stage'); if (!s) return;
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    s.style.transform = 'translate(' + (innerWidth - 1920 * k) / 2 + 'px,' + (innerHeight - 1080 * k) / 2 + 'px) scale(' + k + ')'; };
  fit(); addEventListener('resize', fit);
</script>`;
const STAGE_CSS = `html,body{margin:0;width:100%;height:100%;overflow:hidden}
    .stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0}`;

/** HTML for a 1920x1080 title card. */
export function titleCardHtml(arg: TitleCard): string {
  const font = (w: string) => dataUri(path.join(BRAND, `fonts/Inter-${w}.ttf`), 'font/ttf');
  return `<!doctype html><html><head><style>
    @font-face{font-family:Inter;font-weight:500;src:url(${font('Medium')})}
    @font-face{font-family:Inter;font-weight:600;src:url(${font('SemiBold')})}
    @font-face{font-family:Inter;font-weight:700;src:url(${font('Bold')})}
    ${STAGE_CSS}
    body{font-family:Inter,sans-serif;color:#fff;
      background:#1a2b4c url(${dataUri(path.join(BRAND, 'demo-poster/background.png'), 'image/png')}) center/cover no-repeat}
    .text{position:absolute;left:140px;top:200px}
    .logo{width:560px;display:block;margin-bottom:70px}
    .label{font-weight:600;font-size:34px;letter-spacing:.14em;color:#f89c54;margin-bottom:34px;line-height:1}
    h1{font-weight:700;font-size:108px;line-height:1.1;margin:0 0 22px;white-space:nowrap}
    .sub{font-weight:500;font-size:48px;color:#cbd5e1;line-height:1.2}
  </style></head><body><div class="stage">
    <div class="text" data-max-width="1640">
      <img class="logo" src="${dataUri(path.join(BRAND, 'datos-insights/docrouter-logo-horizontal-white.svg'), 'image/svg+xml')}">
      ${arg.label ? `<div class="label">${arg.label}</div>` : ''}
      <h1>${arg.heading}</h1>
      ${arg.sub ? `<div class="sub">${arg.sub}</div>` : ''}
    </div>
  </div>${FIT_STAGE}</body></html>`;
}

/** Shrink the title until it fits, like the poster builder does. */
export const FIT_TITLE_JS = `(() => {
  const box = document.querySelector('.text'); const h = document.querySelector('h1');
  if (!box || !h) return;
  const max = Number(box.dataset.maxWidth); let size = 108;
  while (h.scrollWidth > max && size > 40) { size -= 2; h.style.fontSize = size + 'px'; }
})();`;

/** HTML showing a 1920x1080 PNG full screen. */
export function imageCardHtml(file: string): string {
  return `<!doctype html><html><head><style>${STAGE_CSS}
    body{background:#1a2b4c} img{display:block;width:1920px;height:1080px}</style></head>
    <body><div class="stage"><img src="${dataUri(file, 'image/png')}"></div>${FIT_STAGE}</body></html>`;
}
