---
layout: docs
title: "DocRouter Flows — Visual Document Automation"
permalink: /docs/flows/
description: "Build document processing pipelines on a visual canvas inside DocRouter. Drag-and-drop nodes for OCR, LLM extraction, connectors, code, and HTTP — with execution logs, pin data, and typed items."
before_now:
  - title: "Before:"
    text: "upload in DocRouter, wire [webhooks](/docs/webhooks/) to n8n or custom code, and glue the OCR and LLM steps together yourself."
  - title: "Now:"
    text: "drag a canvas, **Gmail → Split → OCR → LLM → ERP**: one product, with a full execution log."
concepts:
  - icon: cube
    title: "Canvas:"
    text: "drag nodes from a palette and connect outputs to inputs; shapes and connections follow n8n's look."
  - icon: document
    title: "Items:"
    text: "every node takes and produces a list of items, each with a `json` payload (structured data) and a `binary` payload (PDF pages, attachments)."
  - icon: link
    title: "Expressions:"
    text: "parameters starting with `=` reference upstream outputs, for example `={{ $json.invoice_number }}`."
  - icon: lock
    title: "Pin data:"
    text: "freeze a node's output so downstream nodes reuse it without re-running OCR or LLM calls."
  - icon: clock
    title: "Execution log:"
    text: "status, timing, inputs, outputs and print output for each node; click a node after a run to see what went through it."
  - icon: key
    title: "Credentials:"
    text: "OAuth tokens and API keys are stored once per organization on the **Credentials** tab of **Flows** and injected at run time, never kept in the graph."
learn_more:
  - { title: "Flows blog post", url: "/ai/engineering/docrouter-flows-visual-workflow-automation-for-intelligent-document-processing/", text: "Visual workflow automation for intelligent document processing" }
  - { title: "Architecture", url: "/docs/architecture/", text: "System overview, the document pipeline and the Flows runtime" }
  - { title: "Prompts", url: "/docs/prompts/", text: "The LLM instructions the Run LLM node uses" }
  - { title: "Tags", url: "/docs/tags/", text: "Filter document event triggers and route uploads" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Product event notifications (different from flow webhook triggers)" }
  - { title: "Workflow Platforms", url: "/docs/workflow-platforms/", text: "n8n, Power Automate, Temporal" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Programmatic flow management" }
  - { title: "Open Source", url: "/docs/open-source/", text: "The Apache 2.0 license and self-hosting" }
  - { title: "On-Prem Installation", url: "/docs/on-prem-installation/", text: "Docker Compose, Kubernetes and cloud configuration" }
---

<div class="docs-compact" markdown="1">

**DocRouter Flows** is a visual workflow editor inside DocRouter. You drag nodes onto a canvas, connect them, run the pipeline, and inspect every input and output per step — the same interaction model popularized by tools like [n8n](https://n8n.io), extended with **document-native nodes** (split, OCR, LLM extraction) and **Apache 2.0** licensing so you can embed the platform in commercial products.

Flows connects ingestion, extraction, post-processing, and delivery in one product. No separate glue service required for the common path: **Gmail → Document Split → OCR → LLM → ERP**.

{% include icon-list-panel.html items=page.before_now icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}

Open **Flows** from the left sidebar in the DocRouter app to create or edit pipelines for your organisation.


## When to use Flows

| Goal | Recommended approach |
|---|---|
| Visual end-to-end document pipelines inside DocRouter | **DocRouter Flows** (this page) |
| Tag → prompt → upload extraction only | <a href="{{ '/docs/quick-start/' | relative_url }}">Quick Start</a> — tags and prompts |
| Push extraction results to your backend on events | <a href="{{ '/docs/webhooks/' | relative_url }}">Product webhooks</a> |
| Already use n8n community nodes | <a href="{{ '/docs/n8n/' | relative_url }}">n8n integration</a> |
| Microsoft Power Platform / cloud flows | <a href="{{ '/docs/power-automate/' | relative_url }}">Power Automate</a> |
| Durable **coded** orchestration with custom retry semantics | <a href="{{ '/docs/temporal/' | relative_url }}">Temporal</a> |
| Simple REST upload and poll | <a href="{{ '/docs/rest-api/' | relative_url }}">REST API</a> or SDKs |
{: .minimal-table}

For a deeper walkthrough, see the blog post [DocRouter Flows: Visual Workflow Automation for Intelligent Document Processing]({{ site.baseurl }}{% post_url 2026-06-21-docrouter-flows-visual-workflow-automation-for-intelligent-document-processing %}).


## Core concepts

If you have used n8n, these will feel familiar:

{% include icon-list-panel.html items=page.concepts %}

**Per-node error handling:** Each node has an **on error** setting — stop the run (default) or continue with an error-envelope item downstream.


## Node types

### Document-native

Nodes purpose-built for IDP — no n8n equivalent:

| Node | Purpose |
|---|---|
| **Document event trigger** | Fires on `document.uploaded`, `llm.completed`, etc., filtered by tag |
| **Document Split** | Splits a multi-page PDF into one item per page |
| **Run OCR** | OCR on PDF pages; output on a typed port |
| **Run LLM** | Runs a configured <a href="{{ '/docs/prompts/' | relative_url }}">DocRouter prompt</a> on binary input items; accepts OCR text on a second typed port |
{: .minimal-table}

The OCR output port only connects to the LLM node's second input — one OCR result per page, matched to the corresponding LLM item.

### Generic

| Node | Purpose |
|---|---|
| **Code (Python)** | Sandboxed `def run(items, context)` transforms |
| **HTTP Request** | Outbound REST to any API |
| **Branch / Merge** | Conditional routing and synchronisation |
| **Webhook trigger** | Start a flow from an inbound HTTP call (sync or async) |
| **Schedule trigger** | Cron-based runs with timezone support |
| **Poll triggers** | Gmail, Outlook, Google Drive, OneDrive — poll for new messages or files |
{: .minimal-table}

**Disabled nodes** are skipped during execution — useful when testing one part of a flow.


## Quick start

After completing the <a href="{{ '/docs/quick-start/' | relative_url }}">Quick Start</a> (a tag, a schema and a prompt), build a flow that runs the prompt on every page of each document uploaded with the tag. Watch it (1:40), or follow the steps below:

<div class="not-prose my-6 aspect-video rounded-xl overflow-hidden border border-slate-200 bg-[#1a2b4c]">
  <video class="w-full h-full" controls playsinline preload="metadata" poster="https://media.docrouter.ai/tutorials/flows-2026/poster-v1.jpg">
    <source src="https://media.docrouter.ai/tutorials/flows-2026/docrouter-flows-2026-v1.mp4" type="video/mp4">
    Your browser can't play this video. <a href="https://media.docrouter.ai/tutorials/flows-2026/docrouter-flows-2026-v1.mp4">Download it (MP4, 4 MB)</a>.
  </video>
</div>

### Create a flow
{: .step data-step="1"}

1. Open **Flows** in the sidebar.
2. Click **Create flow**.
{: .substeps data-step="1"}

### Add a trigger
{: .step data-step="2"}

1. Click **Add first step**.
2. Search for **Document event trigger**, and double-click it to place it.
3. Leave the event at `document.uploaded`, and under **Tag filter** pick the tag you created in the Quick Start. Close the node.
{: .substeps data-step="2"}

### Add the processing nodes
{: .step data-step="3"}

1. On the trigger's **+**, add **Document Split**: one item per page.
2. On Document Split's **+**, add **Run LLM**.
3. Click **Add node** (the **+** on the right of the canvas) and add **Run OCR**.
4. Drag from Document Split's output to Run OCR's input.
5. Drag from Run OCR's output to Run LLM's second input, at the bottom of the node: the OCR text for each page.
{: .substeps data-step="3"}

**Tidy up** (bottom left) arranges the graph.

### Pick the prompt
{: .step data-step="4"}

1. Double-click **Run LLM** and choose your prompt from the list. It runs on each item from Document Split, one page per item.
{: .substeps data-step="4"}

### Run it
{: .step data-step="5"}

1. Click **Save**.
2. Click **Activate**: the flow now runs on every document uploaded with the tag.
3. Upload a document with the tag.
4. Open **Executions** to follow the run.
5. Click a node to see its input and output: **Run LLM** shows the prompt's results.
{: .substeps data-step="5"}

**Execute flow** runs a flow by hand, but a document event trigger then has no document to pass on, so test a document flow with an upload.

#### What a flow looks like

![Gmail trigger through Document Split, OCR, LLM, and post-processing to ERP]({{ '/assets/images/docrouter_flow_post_to_erp_or_db.png' | relative_url }}){: .docs-shot}

#### Configuring a node

Click any node to open its panel. The **Run LLM** node lets you pick one of your organisation's DocRouter prompts and runs it against binary items from upstream nodes:

![Run LLM node — prompt selection, input schema, and output panel]({{ '/assets/images/docrouter_flow_llm_node.png' | relative_url }}){: .docs-shot}


## Cloud document connectors

Built-in trigger and action nodes for common enterprise sources:

| Source | Trigger | Action nodes |
|---|---|---|
| Gmail | Poll for messages matching a search query | Send, reply, update labels |
| Microsoft Outlook | Poll by received date | Send, reply, forward, move, flag |
| Google Drive | Watch a folder for new or updated files | Search, download, create folder, move, delete |
| Microsoft OneDrive | Watch a path for new or updated files | Search, list, download, upload |
{: .minimal-table}

**Setup:**

1. **Create a credential** — **Flows → Credentials** tab → choose connector type (e.g. Gmail OAuth2) → complete OAuth.
2. **Add the trigger node** — select credential, set poll interval, optional filter (e.g. `from:vendor@acme.com has:attachment`).
3. **Wire the rest** — trigger emits one item per message or file; attachments arrive in the item's `binary` payload.

The connector list is not closed. Once the architecture is in place, new integrations follow the same pattern — manifest, credentials, HTTP executor — and can often be scaffolded quickly with AI coding assistants like <a href="{{ '/docs/cursor/' | relative_url }}">Cursor</a>.

### Recipe: Gmail → extraction → ERP

```
[Gmail trigger]
      │  (binary: pdf attachment)
      ▼
[Document Split]      ← one item per page
      │
   ┌──┴─────────────┐
   ▼                ▼
[Run OCR] ─────▶ [Run LLM]
                    │
                    ▼
        [Code (Python)]        ← shape fields for your ERP schema
                    │
                    ▼
          [HTTP Request]       ← POST to ERP or database
```

Example post-processing in a **Code (Python)** node:

```python
def run(items, context):
    """Normalize LLM extraction fields before posting to ERP."""
    out = []
    for item in items:
        data = item.get("extraction") or item
        out.append({
            "vendor_name": (data.get("vendor_name") or "").strip(),
            "invoice_number": data.get("invoice_number"),
            "invoice_date": data.get("invoice_date"),
            "total_amount": float(data.get("total_amount") or 0),
            "currency": data.get("currency") or "USD",
            "line_items": data.get("line_items") or [],
        })
    return out
```

The **HTTP Request** node references these fields with expressions — e.g. `={% raw %}{{ $json.invoice_number }}{% endraw %}` in the POST body.


## Recipe: Large documents

A document too long for one prompt (a packet of hundreds of pages, several records in one file) is processed page by page: **Document Split** makes one item per page, **Run OCR** and **Run LLM** read and classify each page, and a **Code (Python)** node puts the pages back together by record. Here, a 13-page surgery schedule packet (synthetic data) is grouped by patient, with a PDF for each (1:42):

<div class="not-prose my-6 aspect-video rounded-xl overflow-hidden border border-slate-200 bg-[#1a2b4c]">
  <video class="w-full h-full" controls playsinline preload="metadata" poster="https://media.docrouter.ai/tutorials/large-documents-2026/poster-v1.jpg">
    <source src="https://media.docrouter.ai/tutorials/large-documents-2026/docrouter-large-documents-2026-v1.mp4" type="video/mp4">
    Your browser can't play this video. <a href="https://media.docrouter.ai/tutorials/large-documents-2026/docrouter-large-documents-2026-v1.mp4">Download it (MP4, 4 MB)</a>.
  </video>
</div>

The result is saved on the document (**Report result to document** on the trigger) and shown on its **Flows** tab.

## Recipe: Human-in-the-loop

For cases where LLM confidence is low or regulations require human sign-off, combine **Branch**, **Code (Python)**, and **HTTP Request** nodes:

![Document upload through split, OCR, LLM, grouping, and branch to EHR or Slack]({{ '/assets/images/docrouter_flow_document_split.png' | relative_url }}){: .docs-shot}

Typical pattern:

1. **Document event trigger** → **Document Split** → **Run OCR** → **Run LLM** (extract patient or record identifiers).
2. **Code (Python)** groups pages and sets a `human_review` flag when grouping is ambiguous.
3. **Branch** routes clean records to an EHR integration; flagged records go to Slack, a ticketing system, or a review queue.
4. Optional second flow with a **Webhook trigger** waits for an approval callback before continuing.

Every execution records per-node inputs, outputs, timing, and logs in the **Executions** panel.


## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
