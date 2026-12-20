# Quick Start tutorial (website)

The Quick Start's screenshots and its tutorial video (about 1:45), both made by driving the real app: create a
tag, a schema and a prompt from the sample files, upload the ACORD 80 PDF with the tag, and see the
extraction. Like the other demos here (`../ocr-plugins-2026`), its sources live in `_demos/` (unpublished),
named like its media collection; the app it films is DocRouter Community Edition (doc-router).

| File | What |
|---|---|
| `steps.cjs` | The Quick Start, step by step: every action, with its sub-step label (1a, 1b…) and caption. The one place to update when the UI changes. |
| `screenshots.cjs` | Performs the steps quickly and captures the five screenshots of [Quick Start](../../docs/quick-start.md). |
| `record-video.cjs` | Performs the same steps as a tutorial video. |
| `cards.cjs` | Title and end cards in the series design (the posters' navy "docrouter" background, from `_brand/`). |
| `lib.cjs` | Shared: sign-in, resetting the demo organization, the API, pasting into editors, drawing the circles. |

Both scripts sign in, empty the **Quick Start** organization (they create it if it's missing), then follow
the guide in the UI with the sample files from `assets/files/`: create the tag `insurance_application`, the
schema and the prompt `ACORD clearance search` (model Gemini Flash Lite), upload the ACORD 80 PDF with the
tag, wait for the extraction and open the document.

## Screenshots: screenshots.cjs

Writes `create-tag`, `create-schema`, `create-prompt`, `upload-tags` and `extraction` to
`assets/images/quick-start/` (WebP, the app window 1100px wide at 2x, shown 768px wide on the page). Before
each capture it draws the step's circles, labelled like the guide's lettered sub-steps, in the style of the
`.substeps` lists (`assets/css/enterprise.css`).

## Video: record-video.cjs

Writes `out/quick-start.mp4` (or `VIDEO_OUT`): 1920x1080, H.264, no sound. A visible cursor moves to each
control, text is typed, the sub-step's circle shows next to the control and a caption in the app's header says
what to do; the wait for the extraction plays 8 times faster (the document list reloads when the state
changes), and title and end cards in the series design frame it. The app window is 1280x720 at 1.5x, captured
with Chrome's screencast (Playwright's own recorder blurs text) and encoded with ffmpeg.

The poster comes from the series builder:

```bash
uv run --no-project --with pillow python _brand/demo-poster/build-demo-poster.py \
  --label "TUTORIAL  ·  1:45" --title "Quick Start" \
  --subtitle "From a document to structured data in five steps" \
  --out _brand/demo-poster/quick-start-2026-poster-v1.jpg
```

## Running them

You need:

- A running DocRouter app, with workers and an LLM key for the model (Gemini by default). Locally, start
  doc-router (`start-all.sh`); the app is at `http://localhost:5173`.
- A user for the captures. Use a dedicated demo user, not your own: its initials show in the header, and it
  must have room for one more organization (a user can be in at most 25). An admin can create one with
  `POST /v0/account/users`.
- Playwright, and Google Chrome. Playwright isn't a dependency of this repo; point `PLAYWRIGHT` at any
  installed copy, or install it globally.
- `cwebp` for the screenshots and `ffmpeg` for the video (`brew install webp ffmpeg`).

```bash
export PLAYWRIGHT=/path/to/node_modules/playwright
export DOCROUTER_EMAIL=quickstart-demo@docrouter.ai
export DOCROUTER_PASSWORD='…'
node _demos/quick-start-2026/screenshots.cjs     # screenshots
node _demos/quick-start-2026/record-video.cjs    # video
```

Optional variables:

| Variable | Default |
|---|---|
| `DOCROUTER_APP_URL` | `http://localhost:5173` |
| `DOCROUTER_API_URL` | `$DOCROUTER_APP_URL/fastapi` |
| `DOCROUTER_ORG_NAME` | `Quick Start` |
| `DOCROUTER_OCR_MODE` | `pymupdf` (for a new organization) |
| `DOCROUTER_MODEL` | `gemini/gemini-3.1-flash-lite` |
| `OUT_DIR` | `assets/images/quick-start` (screenshots) |
| `VIDEO_OUT` | `_demos/quick-start-2026/out/quick-start.mp4` |
| `BROWSER_CHANNEL` | `chrome` |

Never commit the password. Check new screenshots and videos before publishing: nothing personal or from other
organizations should show (the scripts never open the organization menu).

## When the UI changes

The steps find controls by their visible text (**New tag**, **Save Schema**, the sidebar links…) or the
`data-tour` attributes of the app's guided tour. If a step fails, fix it in `steps.cjs`; both scripts pick it
up. If a screen changed, check the circles and the lettered lists in `docs/quick-start.md`, then make new
screenshots and a new video version.

## Published files

`media.docrouter.ai/tutorials/quick-start-2026/` (S3 bucket `analytiq-media-890742589311`):
`docrouter-quick-start-2026-v1.mp4` (recorded 2026-12-20) and `poster-v1.jpg`
(`_brand/demo-poster/quick-start-2026-poster-v1.jpg`), shown on Quick Start (`docs/quick-start.md`) and
Video Tutorials (`docs/video-tutorials.md`). Uploaded with `Cache-Control: public, max-age=31536000,
immutable`: never overwrite one; upload the next version under a new name and change the pages.

```bash
aws s3 cp out/quick-start.mp4 \
  s3://analytiq-media-890742589311/tutorials/quick-start-2026/docrouter-quick-start-2026-v2.mp4 \
  --content-type video/mp4 --cache-control "public, max-age=31536000, immutable" --profile analytiq-code-admin
```
