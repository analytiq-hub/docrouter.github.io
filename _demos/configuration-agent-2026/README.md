# Configuration Agent tutorial (website)

A short video (about 1 minute) of the Configuration Agent setting up extraction for a form, with every change
approved. Recorded with the shared kit (`../tutorial-kit`) against DocRouter Community Edition (doc-router).

| File | What |
|---|---|
| `steps.cjs` | The steps; the labels match the lettered sub-steps of `docs/configuration-agent.md` ("Use it"): 1a, 1b, 2a, 3a |
| `record-video.cjs` | The starting state and the cards |

## The story

1. **Open a document** (1a, 1b): the ACORD 80 application in the Documents list, then its **Chat** tab.
2. **Describe the goal** (2a): "Set up extraction for this form: a schema with the applicant's name and
   mailing address, a prompt that uses it, and a tag that runs the prompt on forms like this one. Then run the
   extraction on this document."
3. **Approve the changes** (3a): each change the agent proposes (`create_schema`, `create_tag`,
   `create_prompt`, `update_document`, `run_extraction`…) is approved as it comes, the caption naming the
   tool; the time the agent spends thinking plays 8 times faster.
4. The extracted fields, on the **Extraction** tab.

The agent's wording and the order of its tool calls change from take to take: watch the video before
publishing it.

## Running it

The starting state is made through the API: the **Configuration Agent** organization (created if missing) is
emptied, the sample PDF is uploaded without tags and read by OCR. The agent runs on its default model
(Claude), so the app needs that provider's key; one take costs a few cents. Requirements and credentials:
`../tutorial-kit/README.md`.

```bash
export PLAYWRIGHT=/path/to/node_modules/playwright
export DOCROUTER_EMAIL=quickstart-demo@docrouter.ai
export DOCROUTER_PASSWORD='…'
node _demos/configuration-agent-2026/record-video.cjs     # -> out/configuration-agent.mp4
```

`DOCROUTER_AGENT_ORG_NAME` changes the organization; `VIDEO_OUT` the output file.

The poster:

```bash
uv run --no-project --with pillow python _brand/demo-poster/build-demo-poster.py \
  --label "TUTORIAL  ·  0:56" --title "The Configuration Agent" \
  --subtitle "It sets up extraction for you, with your approval" \
  --out _brand/demo-poster/configuration-agent-2026-poster-v1.jpg
```

## Published files

`media.docrouter.ai/tutorials/configuration-agent-2026/` (S3 bucket `analytiq-media-890742589311`):
`docrouter-configuration-agent-2026-v1.mp4` (recorded 2026-12-20, 0:56) and `poster-v1.jpg`
(`_brand/demo-poster/configuration-agent-2026-poster-v1.jpg`), shown on Configuration Agent
(`docs/configuration-agent.md`) and Video Tutorials (`docs/video-tutorials.md`). Uploaded with
`Cache-Control: public, max-age=31536000, immutable`: never overwrite one; upload the next take as `-v2` and
change the pages.
