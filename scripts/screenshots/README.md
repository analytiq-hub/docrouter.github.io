# Docs screenshots

Scripts that capture the app screenshots used in the docs, so they can be redone when the UI changes.
They drive a running DocRouter app with Playwright. The `scripts/` folder is not published (see `exclude`
in `_config.yml`).

## quick-start.cjs

Makes the five screenshots of [Quick Start](../../docs/quick-start.md) in `assets/images/quick-start/`:
`create-tag`, `create-schema`, `create-prompt`, `upload-tags` and `extraction` (WebP, 2x).

It signs in, empties the **Quick Start** organization (it creates it if it's missing), then follows the
guide in the UI with the sample files from `assets/files/`: creates the tag `insurance_application`, the
schema and the prompt `ACORD clearance search` (model Gemini Flash Lite), uploads the ACORD 80 PDF with the
tag, waits for the extraction and opens the document.

Before each capture it draws the step's pointers: circles labelled like the guide's lettered sub-steps
(1a, 1b, …), in the style of the `.substeps` lists (`assets/css/enterprise.css`). The labels and what they
point at are in the script; keep them in step with the lists in `docs/quick-start.md`.

### Run it

You need:

- A running DocRouter app, with workers and an LLM key for the model (Gemini by default). Locally, start
  doc-router (`start-all.sh`); the app is at `http://localhost:5173`.
- A user for the screenshots. Use a dedicated demo user, not your own: its initials show in the header, and
  it must have room for one more organization (a user can be in at most 25). An admin can create one with
  `POST /v0/account/users`.
- Playwright, and Google Chrome. Playwright isn't a dependency of this repo; point `PLAYWRIGHT` at any
  installed copy, or install it globally.
- `cwebp` (`brew install webp`).

```bash
PLAYWRIGHT=/path/to/node_modules/playwright \
DOCROUTER_EMAIL=quickstart-demo@docrouter.ai \
DOCROUTER_PASSWORD='…' \
node scripts/screenshots/quick-start.cjs
```

Optional variables:

| Variable | Default |
|---|---|
| `DOCROUTER_APP_URL` | `http://localhost:5173` |
| `DOCROUTER_API_URL` | `$DOCROUTER_APP_URL/fastapi` |
| `DOCROUTER_ORG_NAME` | `Quick Start` |
| `DOCROUTER_OCR_MODE` | `pymupdf` (for a new organization) |
| `DOCROUTER_MODEL` | `gemini/gemini-3.1-flash-lite` |
| `OUT_DIR` | `assets/images/quick-start` |
| `BROWSER_CHANNEL` | `chrome` |

Never commit the password. Check the new screenshots before committing: nothing personal or from other
organizations should show (the script never opens the organization menu).

### When the UI changes

The script finds controls by their visible text (**New tag**, **Save Schema**, the sidebar links…). If a
step fails, update the selector in that step; if a screen changed, check the pointers and the sub-steps in
the guide.
