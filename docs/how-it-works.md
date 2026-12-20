---
layout: docs
title: "How DocRouter Works — AI Document Pipeline"
permalink: /docs/how-it-works/
description: "See how DocRouter turns unstructured documents into structured data: upload via API, email, or UI — AI extracts and validates the data automatically."
details:
  - icon: document
    title: "Processing:"
    text: "handwritten and printed text, tables and forms, signatures, multiple languages, and image quality enhancement."
  - icon: archive
    title: "Formats:"
    text: "PDF documents, JPEG and PNG images, scanned documents, emails and faxes, and more."
integrations:
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Built-in visual automation: OCR and LLM nodes, Gmail and Drive connectors, execution logs" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Upload documents and retrieve structured data over HTTP" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Notifications to your server when processing completes or fails" }
  - { title: "Python SDK", url: "/docs/python-sdk/", text: "Client library for Python" }
  - { title: "TypeScript SDK", url: "/docs/typescript-sdk/", text: "Type-safe client library for Node.js and the browser" }
  - { title: "MCP Server", url: "/docs/mcp/", text: "Model Context Protocol, for AI assistants such as Claude Code and Cursor" }
  - { title: "n8n", url: "/docs/n8n/", text: "The DocRouter n8n connector, for hundreds of apps without code" }
  - { title: "Power Automate", url: "/docs/power-automate/", text: "Microsoft cloud flows with the DocRouter custom connector" }
  - { title: "Temporal", url: "/docs/temporal/", text: "Durable execution for mission-critical document workflows" }
learn_more:
  - { title: "Quick Start", url: "/docs/quick-start/", text: "Step by step: tag, prompt, upload" }
  - { title: "Tags", url: "/docs/tags/", text: "The routing that connects uploads to prompts" }
  - { title: "Prompts", url: "/docs/prompts/", text: "The instructions that drive extraction" }
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured output for extraction results" }
  - { title: "Workflows", url: "/docs/workflows/", text: "Flows and the external workflow platforms, compared" }
---

<div class="docs-compact" markdown="1">

DocRouter turns documents into structured data in three steps, with people reviewing the results before they reach your systems.

### Upload documents
{: .step data-step="1"}

Send documents through the web app, the API, email or a connector. DocRouter accepts PDFs, images and scanned documents.

### Extract and validate
{: .step data-step="2"}

A document's [tags](/docs/tags/) choose the [prompts](/docs/prompts/) that run on it. OCR reads the pages, and a large language model extracts the data and structures it to your [schema](/docs/schemas/). Reviewers check and correct the fields next to the document.

### Deliver the results
{: .step data-step="3"}

Get the structured data through the API, a webhook, a flow, or an integration with your existing systems.

## The pipeline

<div class="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 md:p-6">
  <img src="{{ '/assets/images/docrouter/flow.svg' | relative_url }}" alt="DocRouter workflow: documents in, structured data out" class="w-full max-w-2xl mx-auto">
</div>

<div class="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 md:p-6">
  <img src="{{ '/assets/images/docrouter/docrouter-workflow.svg' | relative_url }}" alt="Detailed DocRouter workflow" class="w-full">
  <p class="mt-4 text-xs text-slate-500 text-center">Documents flow through automated processing, with human review for quality control.</p>
</div>

## In the app

<div class="not-prose my-6">
{% include user-experience-widget.html gap="md:gap-4" %}
</div>

## Integrations

{% include link-rows.html items=page.integrations %}

## Technical details

{% include icon-list-panel.html items=page.details %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
