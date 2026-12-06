# OCR plugins demo (website)

A short video for the website (about 2½ to 3 minutes) on OCR plugins: four engines, where they are
configured, rules that choose the engine by tag, the same scan read by each, and, briefly, how a
plugin is set up in the customer's own AWS account. Built like doc-router's Datos 2026 demo
(`doc-router/tests-ui/demo/datos-2026`: `steps.yaml`, a runner that drives the real UI, captions as an
overlay, the waits cut in editing) and published like it (`media.docrouter.ai/demos/<name>/`, a page under
`/demos/` on this site). Its sources live here, unpublished (`_demos/`, named like its media collection);
the app it films is doc-orchestrator (DocRouter Enterprise, "Smart Document Router").

| File | What |
|---|---|
| `steps.yaml` | The demo: config (team, documents, tags, OCR rules, the extraction prompt), then one entry per step with its caption and UI actions |
| `reset.ts` | Puts the team in its starting state through the app's API, and has each engine read its copy of the scan (the GPU functions start here, not in the take) |
| `run-demo.ts` | The runner (puppeteer-core, your Chrome): live window, headless dry run with screenshots, or recording |
| `lib.ts`, `cards.ts`, `overlay.ts` | Shared helpers; title and image cards; caption bar, cursor and highlights (the dev toolbar hidden) |
| `postprocess.ts` | Turns a recording into an MP4 with the waits sped up |
| `make_scans.py` | Makes the scan-looking documents in the synthetic insurance dataset's `auto/claim_scanned/` (`../synthetic-insurance-dataset`, next to this repository), image only, no text layer |
| `diagram-card.html`, `render-diagram-card.sh` | The chapter 6 card, "How an OCR plugin is set up", rendered as four build-up PNGs in `out/` |
| `probe.ts` | Dev helper: screenshots of the screens and what the API says (not part of a run) |

Ported from doc-router's Datos 2026 demo; the poster comes from `_brand/demo-poster/build-demo-poster.py`.

## Running it

Needs doc-orchestrator's dev stack running (`uv run dev start`: Vite on :5173), with plugins on the code
account's Lambda functions, the `insurance` team, Chrome, and `ffmpeg` for recording. The demo user's
credentials go in a git-ignored `.env` here (`DEMO_EMAIL=...`, `DEMO_PASSWORD=...`) or the environment.

```bash
cd _demos/ocr-plugins-2026
npm install                                   # once: puppeteer-core, js-yaml
node reset.ts                                 # before every take (a few minutes if a GPU function is cold)
node run-demo.ts --headless --shots           # dry run: out/shots/step-NN.png
node run-demo.ts                              # watch it live in a full-screen window
node run-demo.ts --record                     # out/demo-<stamp>.webm + timeline
node postprocess.ts out/demo-<stamp>.webm     # -> out/demo-<stamp>.mp4, waits sped up 6x
```

`--reset` runs the reset first in the same browser; `--only 12-13` runs a range of steps. With the GPU quota
at 8 vCPUs, PaddleOCR and Docling must each be at max 1 execution environment (doc-orchestrator's plugin
READMEs).

## The story

Waits (OCR running, an instance starting, the extraction) are sped up in editing; the captions do not talk about them.

| # | Chapter | ~Time | On screen | Caption gist |
|---|---|---|---|---|
| 0 | Title | 0:05 | Card: "OCR plugins: your engine, in your AWS account" | — |
| 1 | The hard document | 0:15 | Documents, then the scanned repair estimate (crooked, tables) in the viewer | Scans are where OCR decides everything downstream: tables, totals, who and what |
| 2 | Four engines, one place | 0:25 | **System → Plugins**: Textract (Built in), Tesseract (AWS Lambda), PaddleOCR and Docling (AWS Lambda, GPU); a plugin's Settings ("Calls at once") | The site admin sees every engine and where it runs: Textract built in, the others plugins in your account |
| 3 | The team chooses | 0:25 | **Team → Plugins**: enable PaddleOCR and Docling, a glance at Docling's settings (tables on); **Team → OCR**: default Textract, rules by tag (`estimate` → Docling, `scanned` → PaddleOCR) | Each team picks its engines and their settings; tags route each document to the right one |
| 4 | Same scan, four engines | 0:45 | The scan with each engine in turn, each result over the PDF: Textract's boxes, Tesseract's words, PaddleOCR's lines on the crooked scan, Docling's table rebuilt as Markdown | Compare engines on your own documents; keep the one that reads them best |
| 5 | Nothing downstream changes | 0:20 | The tag-triggered extraction on the Docling result: the same schema, totals from the table | Swapping engines does not mean rebuilding prompts |
| 6 | Bring your own engine | 0:30 | The diagram card (steps revealed one by one), then the Register dialog: an ARN, Look up, the preview | A plugin is a Lambda function in your account: Tesseract an ordinary CPU function, PaddleOCR and Docling on GPU instances that scale to zero. Terraform sets up the network, role and registry once; push an image, create the function, register it by its ARN |
| 7 | Close | 0:15 | Card: "Your documents never leave your account"; Book a live demo | Choice of engine, rules by tag, GPU only while it works, the data in your account |

About 3:00. If it runs long, chapter 4 shows Textract and Docling side by side and names Tesseract and
PaddleOCR in a line (about 2:35).

## Making the documents

```bash
uv run --no-project --with pypdfium2 --with pillow --with numpy python _demos/ocr-plugins-2026/make_scans.py --preview
```

Each page is rendered at scan resolution and turned by a small angle, then given paper tone and uneven
light, a slight blur, grain, specks and JPEG artifacts (the estimate, grey at 200 dpi); the FNOL is made
black and white and dithered at fax resolution (204 x 196 dpi), with the sending machine's header line.
Seeded: a run makes the same pages. The sources are `../synthetic-insurance-dataset/auto/claim/`
(`08_estimate_summary.pdf`, `01_first_notice_of_loss.pdf`), and the copies go to `auto/claim_scanned/` beside
them (`--preview` puts a PNG of each first page in `out/`). Add a document to `DOCUMENTS` in the script.

## The diagram card

```bash
_demos/ocr-plugins-2026/render-diagram-card.sh
```

Needs Google Chrome; the fonts and the poster background are this repository's `_brand/`.

## Published files

`media.docrouter.ai/demos/ocr-plugins-2026/` (S3 bucket `analytiq-media-890742589311`):
`docrouter-ocr-plugins-2026-v1.mp4` (the 2026-12-06T01-08-41 take) and `poster-v1.jpg`
(`_brand/demo-poster/ocr-plugins-2026-poster-v1.jpg`), shown on `/demos/ocr-plugins/` (page source `demos/ocr-plugins.md`; `/demo/ocr-plugins/` redirects there). Uploaded with
`Cache-Control: public, max-age=31536000, immutable`: never overwrite one; upload the next version under
a new name and change the page. The chapter times on the page are MP4 times (the timeline's, less the
sped-up waits).
