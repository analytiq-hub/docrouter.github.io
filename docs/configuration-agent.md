---
layout: docs
title: "Configuration Agent"
permalink: /docs/configuration-agent/
description: "The DocRouter Configuration Agent sets up extraction for you: it writes schemas, prompts and tags, runs the extraction, checks the result and revises, with your approval for every change."
coding_agent:
  - icon: sparkles
    title: "It plans and acts:"
    text: "from a goal in plain language, it decides which schemas, prompts and tags are needed, and creates or edits them."
  - icon: refresh
    title: "It tests and iterates:"
    text: "it runs the extraction, validates the output against the schema, and revises until the result is right."
  - icon: user
    title: "You stay in control:"
    text: "every change waits for your approval; reading and checking run automatically."
  - icon: document
    title: "It works in context:"
    text: "it reads the document's OCR text and your existing configuration, and you can @-mention schemas, prompts and tags."
related:
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured output and validation" }
  - { title: "Prompts", url: "/docs/prompts/", text: "Extraction instructions" }
  - { title: "Tags", url: "/docs/tags/", text: "Document routing" }
  - { title: "Knowledge Base Chat", url: "/docs/chat-agents/", text: "Questions and answers over a knowledge base" }
  - { title: "How we built it", url: "/ai/programming/engineering/product/how-we-built-the-document-agent/", text: "The agent loop, tools and approval design (written when it was called the Document Agent)" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Authentication and API reference" }
---

<div class="docs-compact" markdown="1">

The **Configuration Agent** sets up extraction for you. Describe what you need, and it writes the schema, the prompt and the tags, runs the extraction, checks the result and revises, asking for your approval before each change. Open it from the **Chat** tab on any document.

It is an agent, not a chatbot: it doesn't just answer, it changes your configuration and tests it, the way a coding agent such as Claude Code or Cursor edits and tests code.

Watch it set up extraction for a form (0:56):

<div class="not-prose my-6 aspect-video rounded-xl overflow-hidden border border-slate-200 bg-[#1a2b4c]">
  <video class="w-full h-full" controls playsinline preload="metadata" poster="https://media.docrouter.ai/tutorials/configuration-agent-2026/poster-v1.jpg">
    <source src="https://media.docrouter.ai/tutorials/configuration-agent-2026/docrouter-configuration-agent-2026-v1.mp4" type="video/mp4">
    Your browser can't play this video. <a href="https://media.docrouter.ai/tutorials/configuration-agent-2026/docrouter-configuration-agent-2026-v1.mp4">Download it (MP4, 3 MB)</a>.
  </video>
</div>

## How it works

{% include diagrams/configuration-agent-loop.html %}

## Like a coding agent, for extraction

{% include icon-list-panel.html items=page.coding_agent %}

## Configuration Agent or Knowledge Base Chat?

Both open in a chat panel, but they do different jobs:

| | Configuration Agent | Knowledge Base Chat |
|---|---|---|
| Purpose | Set up and tune extraction | Answer questions about your documents |
| Acts on | Schemas, prompts, tags, cases, extraction results, the document | Nothing; it only reads |
| Scope | One document at a time | A knowledge base, a search scope or a case |
| Result | Configuration changes and extraction runs | Answers |
| Where | The **Chat** tab on a document | The **Chat** tab on a knowledge base, the **Search** page or a case |
{: .minimal-table}

## Its tools

The agent works through tools. Tools that read run automatically; tools that change something wait for your approval.

| Kind | Tools |
|---|---|
| Read (automatic) | Get the OCR text and extraction results; list and read documents, schemas, prompts, tags, cases and LLM models; validate a schema, or data against a schema; built-in help on schemas and prompts |
| Write (your approval) | Create, update and delete schemas, prompts, tags and cases; run the extraction; correct an extracted field; update or delete the document; assign documents to a case |
{: .minimal-table}

In DocRouter Delta, the Configuration Agent also works with knowledge bases.

## Use it

### Open a document
{: .step data-step="1"}

1. Open any document in the DocRouter app.
2. Open its **Chat** tab, next to the document.
{: .substeps data-step="1"}

### Describe the goal
{: .step data-step="2"}

1. Type what you need in the message box, in plain language, and press Enter. For example:
   - "Create a schema for this invoice with vendor, date, line items, and total."
   - "Write a prompt to extract the vendor and total, using the Invoice schema, and run it."
   - "Tag this document `invoice` and make the prompt run on that tag."
   - "The date came out as 03/04/2026; make the prompt return YYYY-MM-DD."
{: .substeps data-step="2"}

### Approve the changes
{: .step data-step="3"}

1. The agent reads the document and your configuration, then proposes each change, here `create_schema`. Review it and click **Approve**.
{: .substeps data-step="3"}

It keeps going until the extraction is right; iterate in the same thread, or start a new one. Conversations are saved in **threads** per document, so you can pick them up later.

![The Configuration Agent in the Chat tab: a request, the agent's reasoning and tool calls, and a schema waiting for approval](/assets/images/configuration-agent.webp){: .docs-shot}

## REST API

The same agent is available for custom UIs and automation, under `.../v0/teams/{team_id}/documents/{document_id}/chat`:

| Endpoint | What it does |
|---|---|
| `POST .../chat` | Send `messages`, get replies (optionally streamed). When approval is needed, the response includes `turn_id` and `tool_calls`. |
| `POST .../chat/approve` | Submit approvals: `turn_id` and `approvals` (`[{ "call_id", "approved" }]`) |
| `GET .../chat/tools` | The `read_only` and `read_write` tool names |
| `GET` / `POST .../chat/threads` | List or create threads |
| `GET` / `DELETE .../chat/threads/{thread_id}` | Read or delete a thread |
{: .minimal-table}

Use a **team API token**. Full requests, responses and SSE events: the [interactive API docs](https://app.docrouter.ai/fastapi/docs){: target="_blank" rel="noopener noreferrer"} (tag **agent**).

## Related

{% include link-rows.html items=page.related %}

</div>
