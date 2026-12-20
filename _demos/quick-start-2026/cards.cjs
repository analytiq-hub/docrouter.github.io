// Title cards in the series design shared by every DocRouter video: the poster's navy background with the
// "docrouter" pattern, the white logo, an orange label, a large white heading and a grey line under it.
// Same layout as the OCR plugins demo's cards (../ocr-plugins-2026/cards.ts) and the posters
// (_brand/demo-poster/build-demo-poster.py), with the fonts and images from this repository's _brand/.
//
// titleCard() returns an HTML fragment laid out on a 1920x1080 stage; the video script shows it full
// screen over the app, scaled to the window.

const fs = require('fs');
const path = require('path');

const BRAND = path.resolve(__dirname, '../../_brand');

const dataUri = (file, mime) => {
  if (!fs.existsSync(file)) throw new Error(`Missing asset ${file}`);
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
};

let assets;
function brandAssets() {
  if (!assets) {
    const font = (w) => dataUri(path.join(BRAND, `fonts/Inter-${w}.ttf`), 'font/ttf');
    assets = {
      medium: font('Medium'),
      semibold: font('SemiBold'),
      bold: font('Bold'),
      background: dataUri(path.join(BRAND, 'demo-poster/background.png'), 'image/png'),
      logo: dataUri(path.join(BRAND, 'datos-insights/docrouter-logo-horizontal-white.svg'), 'image/svg+xml'),
    };
  }
  return assets;
}

/** { label, heading, sub } -> an HTML fragment: a 1920x1080 card (scale it with the .qs-stage transform). */
function titleCard({ label, heading, sub }) {
  const a = brandAssets();
  return `<style>
    @font-face{font-family:QSInter;font-weight:500;src:url(${a.medium})}
    @font-face{font-family:QSInter;font-weight:600;src:url(${a.semibold})}
    @font-face{font-family:QSInter;font-weight:700;src:url(${a.bold})}
    .qs-stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;
      font-family:QSInter,Inter,sans-serif;color:#fff;background:#1a2b4c url(${a.background}) center/cover no-repeat}
    .qs-stage .text{position:absolute;left:140px;top:200px}
    .qs-stage .logo{width:560px;display:block;margin-bottom:70px}
    .qs-stage .label{font-weight:600;font-size:34px;letter-spacing:.14em;color:#f89c54;margin-bottom:34px;line-height:1}
    .qs-stage h1{font-weight:700;font-size:108px;line-height:1.1;margin:0 0 22px;white-space:nowrap;color:#fff}
    .qs-stage .sub{font-weight:500;font-size:48px;color:#cbd5e1;line-height:1.2}
  </style>
  <div class="qs-stage"><div class="text">
    <img class="logo" src="${a.logo}">
    ${label ? `<div class="label">${label}</div>` : ''}
    <h1>${heading}</h1>
    ${sub ? `<div class="sub">${sub}</div>` : ''}
  </div></div>`;
}

module.exports = { titleCard };
