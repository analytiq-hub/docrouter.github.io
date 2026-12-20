---
layout: docs
title: "Knowledge Bases"
permalink: /docs/knowledge-bases/
description: "Upload reference documents to DocRouter Knowledge Bases to improve AI extraction accuracy. Use price lists, catalogs, and glossaries to guide your prompts."
features:
  - icon: check
    title: "Better accuracy:"
    text: "the model uses your reference material when it extracts data."
  - icon: document
    title: "Your terminology:"
    text: "teach it the terms your business uses."
  - icon: database
    title: "Reference data:"
    text: "price lists, SKU catalogs, vendor IDs or guidelines."
  - icon: user
    title: "Knowledge Base Chat:"
    text: "the same knowledge base can power a [chat](/docs/chat-agents/) where users ask questions over your documents."
best_practices:
  - title: "Keep it focused:"
    text: "create separate knowledge bases for different topics, such as \"Legal Terms\" and \"Product Specs\"."
  - title: "Clean data:"
    text: "make sure reference documents are clear, well formatted and current."
  - title: "Update regularly:"
    text: "keep price lists, catalogs and reference material up to date."
  - title: "Markdown for chat:"
    text: "for knowledge bases behind Knowledge Base Chat, Markdown documents give better structure."
learn_more:
  - { title: "Prompts", url: "/docs/prompts/", text: "Link knowledge bases to extraction prompts" }
  - { title: "Knowledge Base Chat", url: "/docs/chat-agents/", text: "Chat interfaces on top of your knowledge bases" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Create and manage knowledge bases programmatically" }
---

<div class="docs-compact" markdown="1">

Knowledge bases are collections of reference documents that give the model context: your terminology, rules and reference data. They use retrieval-augmented generation (RAG): the relevant passages are found and added to the model's context.

## Get started

### Create a knowledge base
{: .step data-step="1"}

**Knowledge Bases** in the sidebar → **New Knowledge Base**; give it a name.

### Add reference documents
{: .step data-step="2"}

PDF, TXT or Markdown files: price lists, catalogs, terminology guides.

### Test it in the chat
{: .step data-step="3"}

Open the knowledge base and ask questions in its chat to check the answers.

To use the knowledge base for extraction, select it in the prompt editor; the model then uses it when processing documents.

## What a knowledge base gives you

{% include icon-list-panel.html items=page.features %}

## Settings

Some settings are fixed once the knowledge base exists (create a new one to change them); the others can change at any time.

### Basic settings

| Setting | Required | Description |
|---|---|---|
| Name | Yes | A descriptive name |
| Description | No | What the knowledge base is for |
| Tags | No | Documents with these tags are indexed into the knowledge base automatically |
{: .minimal-table}

### Indexing (fixed after creation)

How documents are split into chunks and embedded.

| Setting | Default | Description |
|---|---|---|
| Chunker type | `recursive` | How documents are split: `recursive` (respects the document structure), `token`, `word` or `sentence` |
| Chunk size | 512 tokens | 50 to 2,000 tokens. Larger chunks keep more context but retrieve less precisely. |
| Chunk overlap | 128 tokens | 0 to chunk size − 1. Overlap keeps context across chunk boundaries. |
| Embedding model | `text-embedding-3-small` | The model that creates the vector embeddings; the choices depend on your LLM providers |
{: .minimal-table .param-table}

### Search and reconciliation (can change)

| Setting | Default | Description |
|---|---|---|
| Coalesce neighbors | 1 | 0 to 5 neighboring chunks returned with each match, for more context; 0 returns only the matched chunks |
| Reconcile enabled | Off | Periodic reconciliation (below) |
| Reconcile interval | None | How often reconciliation runs, at least 60 seconds |
{: .minimal-table .param-table}

Reconciliation fixes drift between document tags and the index: documents with matching tags that aren't indexed, indexed documents that lost their tags, and vectors without a document. You can also run it by hand from the knowledge base's page.

## Managing knowledge bases

| Task | How |
|---|---|
| Create | **Knowledge Bases** → **New Knowledge Base**; set the indexing settings and tags |
| Add documents | Tag them: documents with matching tags are indexed automatically |
| Use with prompts | Select the knowledge base in the prompt editor |
| Fix drift | Turn on reconciliation, or run it by hand |
{: .minimal-table}

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
