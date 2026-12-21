---
layout: docs
title: "Knowledge Bases"
permalink: /docs/knowledge-bases/
description: "A DocRouter knowledge base is a saved set of your team's documents, chosen by case, tags or document fields, that you can search, chat with and use in extraction prompts."
features:
  - icon: tag
    title: "By tag:"
    text: "all the documents with a tag, such as every policy or every contract. It grows as new tagged documents arrive."
  - icon: archive
    title: "By case:"
    text: "the documents of one case, such as a claim and everything filed with it."
  - icon: document
    title: "By document fields or dates:"
    text: "documents with given metadata or uploaded in a date range, alone or together with tags and a case."
best_practices:
  - title: "Start from a tag or a case:"
    text: "they are the simplest ways to choose documents, and the knowledge base stays up to date by itself."
  - title: "Index before you chat:"
    text: "chat answers only from documents that are indexed."
  - title: "Troubleshoot with Search:"
    text: "if an answer looks wrong, search for the words you expect and see which passages come back."
  - title: "Keep reference documents indexed:"
    text: "a kept tag keeps the documents you use every day ready, without waiting for indexing."
learn_more:
  - { title: "Search", url: "/docs/search/", text: "Find passages, and check what a knowledge base holds" }
  - { title: "Knowledge Base Chat", url: "/docs/chat-agents/", text: "Ask questions over a knowledge base, with sources" }
  - { title: "Tags", url: "/docs/tags/", text: "Organize documents, and keep them indexed" }
  - { title: "Prompts", url: "/docs/prompts/", text: "Let an extraction prompt search a knowledge base" }
  - { title: "REST API", url: "/docs/rest-api/", text: "The API reference, including knowledge bases, search and chat" }
---

<div class="docs-compact" markdown="1">

A knowledge base is a **saved set of your team's documents** that you can search and chat with. You choose the documents by case, by tag, or by document fields; nothing is copied, so new documents that match become part of it.

## Get started

### Choose the documents
{: .step data-step="1"}

**Knowledge Bases** in the sidebar → **New knowledge base**, and choose its documents. Or choose them on the [Search](/docs/search/) page, try a few searches, and **Save as a knowledge base**.

### Index them
{: .step data-step="2"}

Documents are searched once they are indexed. On the knowledge base's **Search** tab, search once or click **Make the scope searchable**; the line under the search box says how many documents are searchable.

### Chat
{: .step data-step="3"}

On the **Chat** tab, ask a question. Answers cite their sources, each linked to its page. See [Knowledge Base Chat](/docs/chat-agents/).

## How to organize knowledge bases

{% include icon-list-panel.html items=page.features %}

A knowledge base can also be used by an extraction [prompt](/docs/prompts/), which looks things up in it while it reads a document.

## Troubleshooting

When an answer is missing or wrong, check what the knowledge base actually holds:

- **Documents tab:** is the document there, and is it searchable? A document that failed or has no text can't be found.
- **Search tab:** search for the words or the number you expect. If the passage doesn't come back, chat can't use it either. See [Search](/docs/search/).

## Kept tags and eviction

Documents are indexed when a search needs them, and removed from the index again after they go unused for a while (30 days by default); the next search indexes them again. A **kept tag** keeps a tag's documents indexed all the time, up to a page limit, so they are always ready. Team admins choose kept tags under **Settings → Team → Knowledge base**.

Kept tags and eviction work the same way in Community Edition and DocRouter Delta.

## Settings

Team admins can choose the **embedding model** that indexes the team's documents, under **Settings → Team → Knowledge base**. Amazon Titan Text Embeddings V2 is the default. Community Edition can also use OpenAI's embedding models.

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## API

Knowledge bases, search and chat are available through the API too. See the [REST API](/docs/rest-api/) page for authentication and the interactive API reference.

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
