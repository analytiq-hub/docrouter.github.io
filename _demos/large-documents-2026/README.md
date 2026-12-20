# Process large documents with Flows (website)

A video (about 1:40) of a flow processing a document too long for one prompt: a 13-page surgery schedule packet
with several patients (synthetic data) is split into pages, each page read by OCR and classified by a prompt,
and a Code (Python) node groups the pages by patient and makes a PDF for each. It remakes the original
walkthrough of the same flow on the new UI. Recorded with the shared kit (`../tutorial-kit`) against DocRouter
Community Edition (doc-router).

| File | What |
|---|---|
| `steps.cjs` | The steps: the document, the flow node by node, its run, the result on the document |
| `record-video.cjs` | The starting state (made from `fixture/`) and the cards |
| `fixture/` | The packet (`surgery_schedule_packet.pdf`, synthetic), the prompt and schema "Medical Document Page Classification", the flow "Surgery schedule" (`flow.json`, with `{{TAG_ID}}` and `{{PROMPT_ID}}` filled in at setup) and `meta.json` (names, model, tag) |

The fixture was exported from the Datos 2026 booth demo's `test` organization (doc-router
`tests-ui/demo/datos-2026`), so this tutorial no longer depends on that database.

## The story

1. **A large document**: the packet in the viewer, page by page (the schedule, then each patient's pages).
2. **The flow**: each node opened in turn: the Document event trigger (`document.uploaded`, tag
   **Surgery Pre-Op Schedule**), Document Split, Run OCR (PyMuPDF here; Textract is also available), Run LLM
   (the page classifier) and Code (Python) (the grouping).
3. **The run**: Executions, the run on the packet, the Code node's output (one record and one PDF per patient).
4. **The result, on the document**: the document's **Flows** tab, a patient opened: record number, name, date
   of birth, pages.

Captions only, no lettered circles: `docs/flows.md` has no numbered steps for this recipe ("Recipe: Large
documents" embeds the video).

## Running it

The starting state is made through the API before recording: the **Large Documents** organization (created if
missing) is emptied, gets the tag, the schema, the prompt and the flow from `fixture/`, the flow is activated, and
the packet is uploaded with the tag; the script waits for the flow's run to succeed. The prompt runs on Gemini
Flash Lite. Requirements and credentials: `../tutorial-kit/README.md`.

```bash
export PLAYWRIGHT=/path/to/node_modules/playwright
export DOCROUTER_EMAIL=quickstart-demo@docrouter.ai
export DOCROUTER_PASSWORD='…'
node _demos/large-documents-2026/record-video.cjs     # -> out/large-documents.mp4
```

`DOCROUTER_LARGE_ORG_NAME` changes the organization; `VIDEO_OUT` the output file.

The poster:

```bash
uv run --no-project --with pillow python _brand/demo-poster/build-demo-poster.py \
  --label "TUTORIAL  ·  1:42" --title "Large documents with Flows" \
  --subtitle "Split a packet, read every page, group it by patient" \
  --out _brand/demo-poster/large-documents-2026-poster-v1.jpg
```

## Published files

`media.docrouter.ai/tutorials/large-documents-2026/` (S3 bucket `analytiq-media-890742589311`):
`docrouter-large-documents-2026-v1.mp4` (recorded 2026-12-20, 1:42) and `poster-v1.jpg`
(`_brand/demo-poster/large-documents-2026-poster-v1.jpg`), shown on DocRouter Flows (`docs/flows.md`, "Recipe:
Large documents") and Video Tutorials (`docs/video-tutorials.md`). Uploaded with `Cache-Control: public,
max-age=31536000, immutable`: never overwrite one; upload the next take as `-v2` and change the pages.
