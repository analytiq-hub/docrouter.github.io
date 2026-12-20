# App screenshots (docs pages other than Quick Start)

`screenshots.cjs` captures, from a running DocRouter Community Edition app, the screenshots of:

| File in `assets/images/` | Page | What it shows |
|---|---|---|
| `rest-api-token.webp` | REST API (`docs/rest-api.md`) | **Settings → Organization → API tokens**, the Generate dialog filled in (cancelled: no token is created) |
| `configuration-agent.webp` | Configuration Agent (`docs/configuration-agent.md`) | The Chat tab on the ACORD 80 application: a request, the agent's reasoning and tool calls, and a schema waiting for approval |
| `extraction-results.webp` | Home page and How It Works (`_includes/user-experience-widget.html`) | The document next to its extraction results, no circles, the shape of `docrouter/flow.png` beside it |

WebP at 2x. The first two carry circles labelled like their page's lettered sub-steps (`.substeps`), drawn
with `../quick-start-2026/lib.cjs`; keep the labels in the script and the lists on the pages in step.

## Running it

It uses the **Quick Start** organization as `../quick-start-2026/screenshots.cjs` leaves it (the ACORD 80
application uploaded and extracted), so run that first, with the same demo user and requirements (see
`../quick-start-2026/README.md`). The Configuration Agent shot sends a real request to the agent's model
(Claude by default; it needs that provider's key) and waits up to four minutes for its first proposed change.

```bash
export PLAYWRIGHT=/path/to/node_modules/playwright
export DOCROUTER_EMAIL=quickstart-demo@docrouter.ai
export DOCROUTER_PASSWORD='…'
node _demos/quick-start-2026/screenshots.cjs
node _demos/app-screenshots/screenshots.cjs
ONLY=configuration-agent node _demos/app-screenshots/screenshots.cjs   # one of rest-api, configuration-agent, extraction-results
```

`OUT_DIR` writes somewhere else than `assets/images/`. The agent's wording changes from run to run: check the
screenshot before committing it.
