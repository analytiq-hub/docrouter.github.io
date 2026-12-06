"""Make scan-looking copies of PDFs for the OCR plugins demo: image-only PDFs, with no text layer,
that look like a page put through a scanner or a fax machine.

    uv run --no-project --with pypdfium2 --with pillow --with numpy python _demos/ocr-plugins-2026/make_scans.py            # every document in DOCUMENTS
    uv run --no-project --with pypdfium2 --with pillow --with numpy python _demos/ocr-plugins-2026/make_scans.py --preview  # also a PNG of each first page

From the repository root (docrouter.github.io); uv brings the three packages, nothing is installed.

Each page is rendered at the scan's resolution, then: turned by a small angle (fed in crooked),
an uneven paper tone and light (scanner lid, toner), a slight blur, grain and specks, and JPEG
artifacts; the fax style is also made black and white (dithered) at fax resolution, with the fax
header line at the top. Everything is seeded, so a run makes the same pages every time (the PDF
records when it was made).

The sources are the synthetic insurance dataset's (SOURCE_DIR, a sibling folder) and the copies go
back into it, in auto/claim_scanned/ (OUT_DIR) next to the originals' auto/claim/; --preview writes
the PNGs to out/ next to this file.
"""

from __future__ import annotations

import argparse
import io
import random
from dataclasses import dataclass
from pathlib import Path

import numpy as np
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).resolve().parent
SOURCE_DIR = HERE.parents[2] / "synthetic-insurance-dataset"  # next to this repository
OUT_DIR = SOURCE_DIR / "auto" / "claim_scanned"
PREVIEW_DIR = HERE / "out"


@dataclass(frozen=True)
class Scan:
    source: str  # relative to SOURCE_DIR
    out: str  # file name in OUT_DIR
    style: str  # "scan" (grey, 200 dpi) or "fax" (black and white, 204 x 196 dpi)
    angle: float  # degrees, the first page's; later pages vary around it
    seed: int
    fax_header: str = ""


DOCUMENTS = [
    # Tables: the repair estimate, scanned a little crooked.
    Scan(
        source="auto/claim/08_estimate_summary.pdf",
        out="estimate_CLAIM-AUTO-0001_scan.pdf",
        style="scan",
        angle=1.3,
        seed=8,
    ),
    # A form-like e-mail, received by fax.
    Scan(
        source="auto/claim/01_first_notice_of_loss.pdf",
        out="FNOL_CLAIM-AUTO-0001_fax.pdf",
        style="fax",
        angle=-0.7,
        seed=1,
        fax_header="AUG-15-2026 14:02  FROM: ABC BROKERAGE  (973) 555-0109  TO: BRENMOOR CLAIMS",
    ),
]

SCAN_DPI = 200
FAX_DPI = (204, 196)


def render(page: pdfium.PdfPage, dpi: int) -> Image.Image:
    """The page as a greyscale image at ``dpi``."""
    return page.render(scale=dpi / 72, grayscale=True).to_pil().convert("L")


def turn(img: Image.Image, angle: float) -> Image.Image:
    """Fed in crooked: turned about its centre, the corners filled with the scanner's white."""
    return img.rotate(angle, resample=Image.BICUBIC, expand=False, fillcolor=250)


def paper(arr: np.ndarray, rng: np.random.Generator) -> np.ndarray:
    """Paper tone and uneven light: off-white paper, a soft gradient across the page (the lid
    did not close flat), toner a little lighter than black."""
    h, w = arr.shape
    y = np.linspace(0, 1, h)[:, None]
    x = np.linspace(0, 1, w)[None, :]
    light = 1.0 - 0.06 * (x * rng.uniform(0.5, 1.0)) - 0.04 * (y**2)
    ink = arr.astype(np.float32) / 255.0
    ink = 0.10 + 0.84 * ink  # black is not quite black, white is not quite white
    return np.clip(ink * light * 255.0, 0, 255)


def grain(arr: np.ndarray, rng: np.random.Generator, sigma: float, specks: int) -> np.ndarray:
    """Sensor grain, and dust specks of a few pixels."""
    out = arr + rng.normal(0, sigma, arr.shape)
    h, w = arr.shape
    for _ in range(specks):
        cy, cx = rng.integers(0, h), rng.integers(0, w)
        r = int(rng.integers(1, 3))
        out[max(0, cy - r) : cy + r, max(0, cx - r) : cx + r] = rng.uniform(40, 120)
    return np.clip(out, 0, 255)


def jpeg(img: Image.Image, quality: int) -> Image.Image:
    buffer = io.BytesIO()
    img.save(buffer, "JPEG", quality=quality)
    buffer.seek(0)
    return Image.open(buffer).convert("L")


def header(img: Image.Image, text: str, page: int, pages: int) -> Image.Image:
    """The fax header line the sending machine prints at the top of each page."""
    draw = ImageDraw.Draw(img)
    size = max(18, img.width // 70)
    try:
        font = ImageFont.truetype("/System/Library/Fonts/Courier.ttc", size)
    except OSError:
        font = ImageFont.load_default(size)
    draw.text(
        (int(img.width * 0.04), int(size * 0.6)),
        f"{text}  P.{page:02d}/{pages:02d}",
        fill=0,
        font=font,
    )
    return img


def scan_page(
    page: pdfium.PdfPage, spec: Scan, index: int, pages: int
) -> tuple[Image.Image, tuple[int, int]]:
    rng = np.random.default_rng(spec.seed * 100 + index)
    angle = spec.angle + float(rng.uniform(-0.35, 0.35)) * (index > 0)
    if spec.style == "fax":
        # Fax resolution is not square: render wide, then squash the height to the fine mode's rows.
        img = render(page, FAX_DPI[0])
        img = img.resize((img.width, round(img.height * FAX_DPI[1] / FAX_DPI[0])), Image.BICUBIC)
        if spec.fax_header:
            img = header(img, spec.fax_header, index + 1, pages)
        img = turn(img, angle)
        arr = grain(np.asarray(img, dtype=np.float32), rng, sigma=18, specks=60)
        img = Image.fromarray(arr.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5))
        # Black and white, dithered, as a fax machine prints it.
        img = img.point(lambda v: min(255, int(v * 1.15))).convert("1").convert("L")
        return img, FAX_DPI
    img = turn(render(page, SCAN_DPI), angle)
    arr = paper(np.asarray(img), rng)
    img = Image.fromarray(arr.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    arr = grain(np.asarray(img, dtype=np.float32), rng, sigma=7, specks=25)
    return jpeg(Image.fromarray(arr.astype(np.uint8)), quality=55), (SCAN_DPI, SCAN_DPI)


def make(spec: Scan, preview: bool) -> Path:
    source = SOURCE_DIR / spec.source
    doc = pdfium.PdfDocument(source)
    random.seed(spec.seed)
    pages, dpi = [], (SCAN_DPI, SCAN_DPI)
    for i in range(len(doc)):
        img, dpi = scan_page(doc[i], spec, i, len(doc))
        pages.append(img)
    OUT_DIR.mkdir(exist_ok=True)
    out = OUT_DIR / spec.out
    # Image-only PDF: no text layer, so every engine has to read the pixels.
    pages[0].save(out, "PDF", save_all=True, append_images=pages[1:], resolution=float(dpi[0]))
    if preview:
        PREVIEW_DIR.mkdir(exist_ok=True)
        pages[0].save(PREVIEW_DIR / f"{out.stem}.png")
    return out


def main() -> None:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument(
        "--preview", action="store_true", help="also write a PNG of each first page"
    )
    args = parser.parse_args()
    for spec in DOCUMENTS:
        out = make(spec, args.preview)
        text = len(pdfium.PdfDocument(out)[0].get_textpage().get_text_range())
        print(
            f"{out}: {len(pdfium.PdfDocument(out))} pages, "
            f"{out.stat().st_size // 1024} KB, text layer {text} chars"
        )


if __name__ == "__main__":
    main()
