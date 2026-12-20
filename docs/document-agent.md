---
layout: docs
title: "Document Agent"
permalink: /docs/document-agent/
description: "Set up DocRouter extraction in plain language with the Document Agent. The AI creates schemas, prompts, and tags, runs extraction, and waits for your approval."
abilities:
  - icon: table
    title: "Create or edit schemas:"
    text: "\"Create a schema for this invoice with vendor, date, line items, and total.\""
  - icon: document
    title: "Create or edit prompts:"
    text: "\"Write a prompt to extract vendor and total.\" The agent can link prompts to schemas and run extraction."
  - icon: tag
    title: "Manage tags:"
    text: "create tags, add them to the document, or list the existing ones."
  - icon: refresh
    title: "Run and review extraction,"
    text: "and update the document: rename it, set tags, or edit metadata."
related:
  - { title: "Prompts", url: "/docs/prompts/", text: "Extraction prompts and how they work" }
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured output and validation" }
  - { title: "Tags", url: "/docs/tags/", text: "Document tags and routing" }
  - { title: "Knowledge Base Chat", url: "/docs/chat-agents/", text: "Chat over many documents (RAG)" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Authentication and API reference" }
---

<div class="docs-compact" markdown="1">

The **Document Agent** is an AI assistant scoped to one document. It takes you from "I have a document" to "I have a schema, a prompt and extracted data" by talking instead of filling in forms: it creates or edits schemas, prompts and tags, then runs extraction.

## What you can do

{% include icon-list-panel.html items=page.abilities %}

![Document Agent](/assets/images/document_agent.png){: .docs-shot}

Read-only actions run automatically. Write actions (creating or updating a schema, prompt or tag, running extraction, updating the document) can require your **approval**, so you confirm each change before it runs.

## How to use it

### Open a document
{: .step data-step="1"}

Open any document in the DocRouter app, then the **Chat / Agent** tab.

### Say what you want
{: .step data-step="2"}

In plain language, for example "Create a schema for this invoice…" or "Run extraction".

### Approve the changes
{: .step data-step="3"}

Approve each change the agent proposes. Iterate in the same thread, or start a new one.

Conversations are saved in **threads** per document, so you can pick them up later.

## How it works

The agent is a tool-calling LLM with access to the document's OCR text, optional @-mentions (schemas, prompts, tags), and its working state (the last extraction, schema and prompt revisions). It reads and writes schemas, prompts, tags, document metadata and extraction results. It validates schemas before creating or updating them, and uses help tools when needed. Read-only tools run automatically; write tools can wait for your approval.

## REST API

The same agent is available for custom UIs and automation, under `.../v0/orgs/{organization_id}/documents/{document_id}/chat`:

| Endpoint | What it does |
|---|---|
| `POST .../chat` | Send `messages`, get replies (optionally streamed). When approval is needed, the response includes `turn_id` and `tool_calls`. |
| `POST .../chat/approve` | Submit approvals: `turn_id` and `approvals` (`[{ "call_id", "approved" }]`) |
| `GET .../chat/tools` | The `read_only` and `read_write` tool names |
| `GET` / `POST .../chat/threads` | List or create threads |
| `GET` / `DELETE .../chat/threads/{thread_id}` | Read or delete a thread |
{: .minimal-table}

Use an **organization API token**. Full requests, responses and SSE events: the [interactive API docs](https://app.docrouter.ai/fastapi/docs){: target="_blank" rel="noopener noreferrer"} (tag **agent**).

## Related

{% include link-rows.html items=page.related %}

</div>
