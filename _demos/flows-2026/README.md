# DocRouter Flows tutorial (website)

A video (about 1:40) of building a flow that runs a prompt on every page of each document uploaded with a tag,
then following a run. Recorded with the shared kit (`../tutorial-kit`) against DocRouter Community Edition
(doc-router).

| File | What |
|---|---|
| `steps.cjs` | The steps; the labels match the lettered sub-steps of the Quick start in `docs/flows.md` (1a … 5e) |
| `record-video.cjs` | The starting state and the cards |

## The story

1. **Create a flow** (1a, 1b): Flows, Create flow.
2. **Add a trigger** (2a–2c): Add first step, the Document event trigger, the tag `insurance_application` as its
   filter.
3. **Add the processing nodes** (3a–3e): Document Split and Run LLM from the **+** on each node, Run OCR from
   Add node, then two connections dragged on the canvas: Document Split to Run OCR, and Run OCR to Run LLM's
   second input (the OCR text). Tidy up arranges the graph.
4. **Pick the prompt** (4a): in Run LLM, "ACORD clearance search".
5. **Run it** (5a–5e): Save, Activate, a document uploaded with the tag (through the API, off camera), the run
   in Executions (the wait plays 8 times faster), and Run LLM's output.

A document event trigger run with **Execute flow** gets an empty sample (no document), so the video runs the
flow with an upload, and so do the docs.

## Running it

The starting state is made through the API: the **Flows** organization (created if missing) is emptied
(documents, prompts, schemas, tags and flows), then gets the tag, the schema and the prompt from the sample files
(the prompt without the tag, so only the flow runs it). The prompt's model is Gemini Flash Lite. Requirements and
credentials: `../tutorial-kit/README.md`.

```bash
export PLAYWRIGHT=/path/to/node_modules/playwright
export DOCROUTER_EMAIL=quickstart-demo@docrouter.ai
export DOCROUTER_PASSWORD='…'
node _demos/flows-2026/record-video.cjs     # -> out/flows.mp4
```

`DOCROUTER_FLOWS_ORG_NAME` changes the organization; `VIDEO_OUT` the output file.

The poster:

```bash
uv run --no-project --with pillow python _brand/demo-poster/build-demo-poster.py \
  --label "TUTORIAL  ·  1:40" --title "DocRouter Flows" \
  --subtitle "A visual pipeline that runs on every upload" \
  --out _brand/demo-poster/flows-2026-poster-v1.jpg
```

## Published files

`media.docrouter.ai/tutorials/flows-2026/` (S3 bucket `analytiq-media-890742589311`): `docrouter-flows-2026-v1.mp4`
(recorded 2026-12-20, 1:40) and `poster-v1.jpg` (`_brand/demo-poster/flows-2026-poster-v1.jpg`), shown on
DocRouter Flows (`docs/flows.md`) and Video Tutorials (`docs/video-tutorials.md`). Uploaded with
`Cache-Control: public, max-age=31536000, immutable`: never overwrite one; upload the next take as `-v2` and change
the pages.
