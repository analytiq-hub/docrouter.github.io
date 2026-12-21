---
layout: docs
title: "Document Tags"
permalink: /docs/tags/
description: "Tags connect documents to AI extraction prompts in DocRouter. Create a tag, link a prompt, and every uploaded document with that tag is automatically processed."
best_practices:
  - title: "Be specific:"
    text: "use distinct tags such as `invoice-us` and `invoice-eu` when they need different prompts."
  - title: "Track status:"
    text: "tags such as `pending-review` or `approved` can mark workflow stages."
  - title: "Stay consistent:"
    text: "agree on tag names across your team to keep the workspace organized."
learn_more:
  - { title: "Prompts", url: "/docs/prompts/", text: "Extraction instructions that run on tagged documents" }
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured output for your prompts" }
  - { title: "Quick Start", url: "/docs/quick-start/", text: "The full tag, prompt, upload workflow" }
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Search documents by tag, and keep them indexed" }
---

<div class="docs-compact" markdown="1">

Tags connect documents to prompts: a prompt runs on a document only when they share a tag. That makes tags **required** for automatic data extraction.

## Get started

### Create a tag
{: .step data-step="1"}

Set up a category for your document type, for example `invoices` or `receipts`.

### Create a prompt
{: .step data-step="2"}

Write the extraction instructions and **link the prompt to your tag**.

### Upload documents
{: .step data-step="3"}

Apply the tag at upload, and the linked prompt runs automatically.

## Managing tags

| Task | How |
|---|---|
| Create a tag | **Tags** in the sidebar → **Create Tag**; give it a name and a color |
| Tag new documents | Select the tags in the upload dialog |
| Tag existing documents | **Actions → Edit Tags** in the document list |
| Keep a tag's documents searchable | **Settings → Team → Knowledge base → Kept indexed** (team admins) |
{: .minimal-table}

Tags also choose documents for [search and knowledge bases](/docs/knowledge-bases/). A **kept tag** keeps its documents indexed all the time, up to a page limit, so they are always ready to search. A tag can't be deleted while it is a kept tag, or while a knowledge base uses it.

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
