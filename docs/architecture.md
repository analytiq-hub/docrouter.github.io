---
layout: docs
title: "DocRouter Architecture"
permalink: /docs/architecture/
description: "How DocRouter is built: frontend, API, queue workers, MongoDB, OCR and LLM services, the document pipeline, and workflow automation via Flows and external platforms."
related:
  - { title: "How It Works", url: "/docs/how-it-works/", text: "The user-facing pipeline" }
  - { title: "Workflow Platforms", url: "/docs/workflow-platforms/", text: "Automation options, built-in and external" }
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "The built-in visual automation" }
  - { title: "Platform", url: "/docs/platform/", text: "Clouds, LLM providers and OCR modes" }
  - { title: "On-Prem Installation", url: "/docs/on-prem-installation/", text: "Install and cloud setup" }
  - { title: "Open Source", url: "/docs/open-source/", text: "License and source code" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Programmatic access; see also the Python and TypeScript SDKs" }
---

<div class="docs-compact" markdown="1">

{% include edition-note.html topic="architecture" %}

DocRouter is a multi-tenant document intelligence platform: ingest documents, run OCR, extract structured data with LLMs, and automate the path into downstream systems. This page describes how the pieces fit together. For deploy and cloud keys, see [On-Prem Installation]({{ '/docs/on-prem-installation/' | relative_url }}) and [Platform]({{ '/docs/platform/' | relative_url }}). For the product walkthrough, see [How It Works]({{ '/docs/how-it-works/' | relative_url }}).

## System overview

| Layer | Role |
| ----- | ---- |
| **Frontend (Vite + React)** | Document library, prompts/schemas/tags, PDF review, Flows canvas, admin settings |
| **Backend (FastAPI)** | REST API: documents, OCR, LLM results, prompts, schemas, tags, flows, webhooks, account config |
| **Workers** | Async consumers for OCR, LLM extraction, knowledge-base indexing, webhooks, and flow runs |
| **MongoDB** | App state, versioned prompts/schemas, encrypted credentials, flow definitions and executions, work queues |
| **Blob storage** | Document binaries and OCR output |
| **LLM providers** | Inference via [LiteLLM](https://github.com/BerriAI/litellm) (OpenAI, Anthropic, Bedrock, Vertex, Azure, …) |
{: .minimal-table}

<div data-excalidraw="/assets/excalidraw/doc_router_architecture.excalidraw" class="excalidraw-container">
  <div class="loading-placeholder">Loading diagram...</div>
</div>

<p class="not-prose -mt-4 mb-1 text-xs text-slate-500 text-center"><span class="font-medium text-slate-600">Figure 1:</span> DocRouter system architecture: application services, cloud APIs, and OCR/LLM providers.</p>
<p class="not-prose mb-8 text-xs text-center"><a href="/excalidraw-edit?file=/assets/excalidraw/doc_router_architecture.excalidraw" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Edit in Excalidraw</a></p>

On-prem, the same services run under Docker Compose or Kubernetes and call managed cloud APIs for storage, OCR, email, and models. See the [on-prem architecture diagram]({{ '/docs/on-prem-installation/' | relative_url }}).

### Request path

1. UI or SDK/REST client calls the FastAPI backend (team-scoped routes under `/v0/teams/{team_id}/…`).
2. Synchronous work (auth, CRUD, reads) completes in the API process.
3. Heavy work (OCR, LLM, flow execution, outbound webhooks) is enqueued; workers process messages and update MongoDB (and document state).
4. Optionally, multi-step workflows are triggered.
5. Clients poll the status, subscribe through webhooks, or rely on workflow nodes to send results to the target system.

Worker pool sizes are configurable per queue: `ocr`, `llm` (whose workers also take the `case_llm` queue), `kb_index`, `webhook` and `flow_run`. Each worker process also runs two hourly tasks: `kb_maintenance` (removes the passages of documents not used for a while, and keeps the documents of kept tags indexed) and `flow_cleanup` (deletes expired flow executions).

## Document pipeline

The default extraction path is tag- and prompt-driven:

1. **Upload** — Document stored; tags select which prompts apply ([Tags]({{ '/docs/tags/' | relative_url }}), [Quick Start]({{ '/docs/quick-start/' | relative_url }})).
2. **OCR** — Team OCR mode runs (e.g. Textract); normalized OCR payload stored for extraction and search ([Platform]({{ '/docs/platform/' | relative_url }})).
3. **LLM extraction** — Matching [prompts]({{ '/docs/prompts/' | relative_url }}) and optional [schemas]({{ '/docs/schemas/' | relative_url }}) produce structured results via LiteLLM.
4. **Workflow steps** (optional), including human-in-the-loop triggers.
5. **Export / notify** — REST/SDK download, webhooks, or push to ERP.

Statuses progress through states such as `ocr_completed` → `llm_completed`. Flows and external workflows extend or replace the “what happens after upload” story.

## Automation layer (workflows)

Customers need more than a fixed Upload → OCR → LLM path: branching, schedules, email/drive triggers, agents, and delivery to ERP or review queues. DocRouter supports built-in and external [workflows]({{ '/docs/workflow-platforms/' | relative_url }}).

### Built-in: DocRouter Flows

[DocRouter Flows]({{ '/docs/flows/' | relative_url }}) is a first-party visual DAG editor and runtime in the same deployment (no separate Temporal/n8n cluster required).

![DocRouter Flows canvas with Gmail trigger, Document Split, OCR, LLM, and HTTP nodes]({{ '/assets/images/docrouter_flow_post_to_erp_or_db.png' | relative_url }}){: .docs-shot}

Triggers include manual, schedule, webhook, chat, poll, and document events. Execution history (inputs, outputs, timing, logs) is available in the UI. Details: [Flows]({{ '/docs/flows/' | relative_url }}) and the [Flows blog post]({{ site.baseurl }}{% post_url 2026-06-21-docrouter-flows-visual-workflow-automation-for-intelligent-document-processing %}).

### External workflow platforms

When automation lives outside DocRouter, treat DocRouter as the document/OCR/LLM service and orchestrate from elsewhere:

| Platform | Role |
| -------- | ---- |
| [n8n]({{ '/docs/n8n/' | relative_url }}) | Visual flows with community nodes and SaaS connectors |
| [Power Automate]({{ '/docs/power-automate/' | relative_url }}) | Microsoft cloud flows via the DocRouter custom connector |
| [Temporal]({{ '/docs/temporal/' | relative_url }}) | Durable coded orchestration |
| [Webhooks]({{ '/docs/webhooks/' | relative_url }}) + [REST API]({{ '/docs/rest-api/' | relative_url }}) | Event-driven or pull-based custom backends |
{: .minimal-table}

Product webhooks (extraction completed, etc.) are distinct from Flow webhook *triggers*.

## Deployment topology

| Mode | What you run | Cloud / LLM config |
| ---- | ------------ | ------------------ |
| **Hosted SaaS** | Nothing — [app.docrouter.ai](https://app.docrouter.ai) | Provided for you ([Platform]({{ '/docs/platform/' | relative_url }})) |
| **Self-hosted** | Frontend, backend, workers, MongoDB, reverse proxy | You supply AWS/GCP/Azure and LLM keys ([On-Prem Installation]({{ '/docs/on-prem-installation/' | relative_url }})) |
{: .minimal-table}

Self-host via [Docker Compose]({{ '/docs/docker-compose-install/' | relative_url }}) or [Kubernetes]({{ '/docs/kubernetes-install/' | relative_url }}). DocRouter does not require AWS Lambda/ECS/EKS for on-prem; it uses cloud *APIs* (S3, Textract, SES, Bedrock, Vertex, Foundry, etc.) as configured.

## Security & credentials

- Documents and secrets use encryption in transit and at rest where configured for the deployment.
- Deployment-wide cloud credentials live in MongoDB `cloud_config` (AWS, GCP, Azure); per-provider LLM keys in encrypted `llm_providers`.
- Team and role-based access control scopes documents, prompts, and flows.
- Audit-oriented logging supports compliance review; enable CloudTrail (and equivalents) in your cloud accounts for infrastructure audit.

Admin UIs: **Settings → System** for the LLM providers and the AWS, GCP and Azure setup. See [LLM Configuration]({{ '/docs/llm-configuration/' | relative_url }}).

## Integration patterns

How DocRouter typically sits in a larger stack (not alternate product architectures):

<div class="not-prose grid md:grid-cols-2 gap-6 my-6">
  <div>
    <img src="{{ '/assets/images/docrouter/architecture_erp.png' | relative_url }}" alt="DocRouter feeding structured data into an ERP" class="w-full rounded-lg border border-slate-200 m-0">
    <p class="text-xs text-slate-500 mt-2"><strong class="font-medium text-[#1a2b4c]">ERP / ops systems</strong> — Extract with prompts or Flows, then POST or sync into ERP, EHR, or databases.</p>
  </div>
  <div>
    <img src="{{ '/assets/images/docrouter/architecture_ai_enabler.png' | relative_url }}" alt="DocRouter as an AI document layer in a larger application stack" class="w-full rounded-lg border border-slate-200 m-0">
    <p class="text-xs text-slate-500 mt-2"><strong class="font-medium text-[#1a2b4c]">AI application layer</strong> — Use DocRouter as the document understanding service behind your own product UI and agents.</p>
  </div>
</div>

## Related

{% include link-rows.html items=page.related %}

</div>
<style>
.excalidraw-container {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  background: white;
  display: block;
  margin: 2rem 0;
  min-height: 400px;
}
.excalidraw-container svg {
  width: 100%;
  height: auto;
  display: block;
  margin: 0;
}
.loading-placeholder {
  padding: 2rem;
  text-align: center;
  color: #666;
}
</style>
<script type="module" src="/assets/js/excalidraw/render-excalidraw.js"></script>
