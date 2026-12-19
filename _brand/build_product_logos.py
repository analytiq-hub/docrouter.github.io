#!/usr/bin/env python3
"""Build the DocRouter product logo family (AWS Marketplace listings + website).

Both products use the same lockup around the traced head mark from build_logos.py: "DocRouter"
with the product line under it. The product line is set in one size for both products, the size at
which "Community Edition" is exactly as wide as "DocRouter".
- DocRouter Community Edition: warm site gradient, "Community Edition".
- DocRouter Delta: the same colors as Community Edition (the products are not told apart by color),
  "Delta". In the square logo "Delta" is set in the title font, larger (1.7 times the shared product
  line), so the short word fills the line. In the wide (horizontal) logo Delta reads "DocRouter Delta"
  on one line, centered on the mark.

Writes transparent SVG + PNG into _brand/products/<product>/ and the company mark into
_brand/products/company/, plus a preview sheet _brand/products/product-logos-preview.png.

logo-aws-marketplace (640 x 320) is the AWS Marketplace product logo: the listing page shows the logo
in a wide box at a small size, where a square lockup leaves the product line a few pixels tall. It is
2:1, with the text taking most of the width. Community Edition: "DocRouter" over "Community Edition",
the mark on their left, a little taller than the two lines. Delta: "DocRouterDelta" on one line, one
word in two colours (the name rolls as one), the mark before it at 1.9 times the capitals.

AWS Marketplace sizes: product logo 120-640 px, 1:1 or 2:1, transparent or white background;
company (seller profile) logo 220 x 220 px, transparent, 10 px padding on each side.

Run with the logo venv:  .logo-venv/bin/python _brand/build_product_logos.py
"""

from __future__ import annotations

import sys
from dataclasses import dataclass
from pathlib import Path

import cairosvg
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_logos import GRADIENT_STOPS, ICON_HEIGHT, NAVY, trace_mark  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "_brand/products"
PREVIEW = ROOT / "_brand/products/product-logos-preview.png"
TITLE_FONT = ROOT / "_brand/fonts/IBM-Plex-Sans-SemiBold.ttf"
SUB_FONT = ROOT / "_brand/fonts/Inter-Medium.ttf"
DARK_NAVY = "#1A2B4C"

TITLE_CAP = 0.40 * ICON_HEIGHT  # "DocRouter" cap height, relative to the mark height
LINE_GAP = 0.12 * ICON_HEIGHT  # title baseline to second-line cap top


@dataclass
class Product:
    slug: str
    label: str
    subtitle: str
    stops: tuple[tuple[float, str], ...]  # mark gradient, top to bottom
    sub_color: str  # second line on light backgrounds
    sub_color_dark: str  # second line on dark backgrounds
    wide_inline: bool = False  # wide logo: product word on the "DocRouter" line
    sub_font: Path = SUB_FONT  # square logo: the product line's font
    sub_scale: float = 1.0  # square logo: the product line's size, relative to the shared size
    marketplace_joined: bool = False  # Marketplace logo: "DocRouterDelta", one word in two colours


PRODUCTS = (
    Product(
        "docrouter-community-edition", "DocRouter Community Edition", "Community Edition",
        stops=GRADIENT_STOPS, sub_color="#FF7A45", sub_color_dark="#FFB27A",
    ),
    Product(
        "docrouter-delta", "DocRouter Delta", "Delta",
        stops=GRADIENT_STOPS, sub_color="#FF7A45", sub_color_dark="#FFB27A",
        wide_inline=True, marketplace_joined=True, sub_font=TITLE_FONT, sub_scale=1.7,
    ),
)


def text_group(text: str, font_path: Path, cap_height: float, color: str) -> tuple[str, float]:
    """Outlined text, cap top at y=0, baseline at y=cap_height. Returns (svg, width)."""
    font = TTFont(font_path)
    glyphs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
    cap = font["OS/2"].sCapHeight or int(font["head"].unitsPerEm * 0.72)
    scale = cap_height / cap
    x, chunks = 0.0, []
    for char in text:
        name = cmap[ord(char)]
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(TransformPen(pen, (1, 0, 0, -1, 0, 0)))
        if d := pen.getCommands():
            chunks.append(f'<path fill="{color}" transform="translate({x:.2f} 0) scale({scale:.6f})" d="{d}"/>')
        x += hmtx[name][0] * scale
    return f'<g transform="translate(0 {cap_height:.2f})">{"".join(chunks)}</g>', x


def wordmark(p: Product, on_dark: bool, centered: bool, inline: bool = False,
             joined: bool = False) -> tuple[str, float, float]:
    """"DocRouter" over the product line, or both on one line (``joined``: with no space between,
    one word in two colours). Returns (svg, width, height)."""
    accent = p.sub_color_dark if on_dark else p.sub_color
    title_color = "#FFFFFF" if on_dark else NAVY
    if joined:
        first, fw = text_group("DocRouter", TITLE_FONT, TITLE_CAP, title_color)
        second, sw = text_group(p.subtitle, TITLE_FONT, TITLE_CAP, accent)
        return f'<g>{first}</g><g transform="translate({fw:.2f} 0)">{second}</g>', fw + sw, TITLE_CAP
    if inline:
        # "DocRouter Delta": one line, same size and font, the product word in the accent color.
        first, fw = text_group("DocRouter ", TITLE_FONT, TITLE_CAP, title_color)
        second, sw = text_group(p.subtitle, TITLE_FONT, TITLE_CAP, accent)
        return f'<g>{first}</g><g transform="translate({fw:.2f} 0)">{second}</g>', fw + sw, TITLE_CAP
    title, tw = text_group("DocRouter", TITLE_FONT, TITLE_CAP, title_color)
    # One product-line size for all products: "Community Edition" exactly as wide as "DocRouter".
    # A product can scale it and change its font (Delta: a short word, larger, in the title font).
    _, ref_w = text_group("Community Edition", SUB_FONT, 100.0, accent)
    sub_cap = 100.0 * tw / ref_w * p.sub_scale
    sub, sw = text_group(p.subtitle, p.sub_font, sub_cap, accent)
    sx = (tw - sw) / 2 if centered else 0.0
    sub_y = TITLE_CAP + LINE_GAP
    body = f'<g>{title}</g><g transform="translate({sx:.2f} {sub_y:.2f})">{sub}</g>'
    return body, tw, sub_y + sub_cap


def gradient(gid: str, stops) -> str:
    s = "".join(f'<stop offset="{o * 100:.0f}%" stop-color="{c}"/>' for o, c in stops)
    return f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1">{s}</linearGradient>'


def mark_symbol(raw: str, on_dark: bool) -> str:
    return raw.replace('fill="currentColor"', f'fill="{"#FFFFFF" if on_dark else "url(#mark)"}"')


def svg_doc(w: float, h: float, body: str, label: str, defs: str) -> str:
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.2f}" '
        f'height="{h:.2f}" role="img" aria-label="{label}">{defs}{body}</svg>\n'
    )


def fit_scale(cw: float, ch: float, box_w: float, box_h: float, pad: float) -> float:
    return min((box_w - 2 * pad) / cw, (box_h - 2 * pad) / ch)


def fit(content: str, cw: float, ch: float, box_w: float, box_h: float, pad: float, label: str,
        defs: str, scale: float | None = None) -> str:
    """Center content in the box; ``scale`` (shared by all products) keeps marks the same size."""
    s = scale if scale is not None else fit_scale(cw, ch, box_w, box_h, pad)
    x, y = (box_w - cw * s) / 2, (box_h - ch * s) / 2
    return svg_doc(box_w, box_h, f'<g transform="translate({x:.2f} {y:.2f}) scale({s:.6f})">{content}</g>',
                   label, defs)


def square(sym: str, sym_w: float, word: str, ww: float, wh: float) -> tuple[str, float, float]:
    """Mark above the centered wordmark."""
    gap = 0.16 * ICON_HEIGHT
    w = max(sym_w, ww)
    body = (
        f'<g transform="translate({(w - sym_w) / 2:.2f} 0)">{sym}</g>'
        f'<g transform="translate({(w - ww) / 2:.2f} {ICON_HEIGHT + gap:.2f})">{word}</g>'
    )
    return body, w, ICON_HEIGHT + gap + wh


def wide(sym: str, sym_w: float, word: str, ww: float, wh: float) -> tuple[str, float, float]:
    """Mark left, left-aligned wordmark right, vertically centered on the mark."""
    gap = 0.14 * ICON_HEIGHT
    body = f'<g>{sym}</g><g transform="translate({sym_w + gap:.2f} {(ICON_HEIGHT - wh) / 2:.2f})">{word}</g>'
    return body, sym_w + gap + ww, ICON_HEIGHT


def marketplace(sym: str, sym_w: float, word: str, ww: float, wh: float) -> tuple[str, float, float]:
    """The stacked wordmark with the mark on its left, the mark only a little taller than the two
    lines: the text, not the mark, takes most of the width, since the listing shows the logo small."""
    m = MARK_OVER_TEXT * wh / ICON_HEIGHT  # the mark's scale
    mark_w, mark_h = sym_w * m, ICON_HEIGHT * m
    gap = 0.10 * mark_h
    body = (
        f'<g transform="scale({m:.6f})">{sym}</g>'
        f'<g transform="translate({mark_w + gap:.2f} {(mark_h - wh) / 2:.2f})">{word}</g>'
    )
    return body, mark_w + gap + ww, mark_h


def marketplace_joined(sym: str, sym_w: float, word: str, ww: float, wh: float) -> tuple[str, float, float]:
    """The mark before the one-line name ("DocRouterDelta"), 1.9 times the capitals' height and
    centered on them."""
    m = JOINED_MARK_OVER_CAPS * wh / ICON_HEIGHT
    mark_w, mark_h = sym_w * m, ICON_HEIGHT * m
    gap = 0.28 * wh
    body = (
        f'<g transform="scale({m:.6f})">{sym}</g>'
        f'<g transform="translate({mark_w + gap:.2f} {(mark_h - wh) / 2:.2f})">{word}</g>'
    )
    return body, mark_w + gap + ww, mark_h


def write(folder: Path, name: str, svg: str, px_w: int, px_h: int) -> Path:
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"{name}.svg").write_text(svg)
    png = folder / f"{name}.png"
    cairosvg.svg2png(bytestring=svg.encode(), write_to=str(png), output_width=px_w, output_height=px_h)
    print(f"{png.relative_to(ROOT)}  {px_w}x{px_h}")
    return png


SQUARE = (640, 640, 40)
WIDE = (640, 320, 28)
MARKETPLACE = (640, 320, 16)  # AWS Marketplace: 120-640 px, 1:1 or 2:1
MARK_OVER_TEXT = 1.25  # the Marketplace logo's mark height, relative to the two text lines
JOINED_MARK_OVER_CAPS = 1.9  # the joined Marketplace logo's mark height, relative to the capitals


def layouts(p: Product, raw: str, raw_w: float, on_dark: bool):
    sym = mark_symbol(raw, on_dark)
    sq = square(sym, raw_w, *wordmark(p, on_dark, centered=True))
    wd = wide(sym, raw_w, *wordmark(p, on_dark, centered=False, inline=p.wide_inline))
    return sym, sq, wd


def shared_square_scale(raw: str, raw_w: float) -> float:
    """One square-logo scale for all products: the mark and "DocRouter" come out the same size.
    (Wide logos are fitted per product: their wordmarks differ in length.)"""
    scales = []
    for p in PRODUCTS:
        _, (_, sw, sh), _ = layouts(p, raw, raw_w, False)
        scales.append(fit_scale(sw, sh, *SQUARE))
    return min(scales)


def build_product(p: Product, raw: str, raw_w: float, square_scale: float) -> list[tuple[Path, bool]]:
    folder = ASSETS / p.slug
    defs = f"<defs>{gradient('mark', p.stops)}</defs>"
    out: list[tuple[Path, bool]] = []
    for on_dark, suffix in ((False, ""), (True, "-white")):
        sym, (sq, sw, sh), (wd, dw, dh) = layouts(p, raw, raw_w, on_dark)
        out.append((write(folder, f"logo-square{suffix}",
                          fit(sq, sw, sh, *SQUARE, p.label, defs, square_scale), 640, 640), on_dark))
        out.append((write(folder, f"logo-wide{suffix}",
                          fit(wd, dw, dh, *WIDE, p.label, defs), 640, 320), on_dark))
        if not on_dark:  # the listing page is white
            if p.marketplace_joined:
                mp = marketplace_joined(sym, raw_w, *wordmark(p, on_dark, centered=False, joined=True))
            else:
                mp = marketplace(sym, raw_w, *wordmark(p, on_dark, centered=False))
            out.append((write(folder, "logo-aws-marketplace",
                              fit(*mp, *MARKETPLACE, p.label, defs), 640, 320), on_dark))
        out.append((write(folder, f"mark{suffix}",
                          fit(sym, raw_w, ICON_HEIGHT, 512, 512, 24, p.label, defs), 512, 512), on_dark))
    return out


def preview(items: list[tuple[Path, bool]]) -> None:
    """Light-background logos on white, white variants on navy."""
    tiles = [(Image.open(p).convert("RGBA"), dark, p) for p, dark in items]
    pad, cols = 36, 3
    cell_w = max(t.width for t, _, _ in tiles) + 2 * pad
    cell_h = max(t.height for t, _, _ in tiles) + 2 * pad
    rows = -(-len(tiles) // cols)
    sheet = Image.new("RGB", (cols * cell_w, rows * cell_h), "#FFFFFF")
    draw = ImageDraw.Draw(sheet)
    for i, (t, dark, path) in enumerate(tiles):
        r, c = divmod(i, cols)
        x0, y0 = c * cell_w, r * cell_h
        draw.rectangle([x0, y0, x0 + cell_w, y0 + cell_h], fill=DARK_NAVY if dark else "#F4F5F7")
        sheet.paste(t, (x0 + (cell_w - t.width) // 2, y0 + (cell_h - t.height) // 2), t)
        draw.text((x0 + 8, y0 + 6), f"{path.parent.name}/{path.name}", fill="#888888")
    PREVIEW.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(PREVIEW)
    print("preview", PREVIEW.relative_to(ROOT))


def main() -> None:
    raw, raw_w = trace_mark()
    items: list[tuple[Path, bool]] = []
    square_scale = shared_square_scale(raw, raw_w)
    for p in PRODUCTS:
        items += build_product(p, raw, raw_w, square_scale)
    # Company (seller profile) logo: the Community Edition mark, 220 x 220, 10 px padding.
    defs = f"<defs>{gradient('mark', GRADIENT_STOPS)}</defs>"
    items.append((write(ASSETS / "company", "company-logo-220",
                        fit(mark_symbol(raw, False), raw_w, ICON_HEIGHT, 220, 220, 10, "DocRouter", defs),
                        220, 220), False))
    preview(items)


if __name__ == "__main__":
    main()
