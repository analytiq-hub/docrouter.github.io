---
layout: docs
title: "Knowledge Base Chat"
permalink: /docs/chat-agents/
description: "Ask questions about your documents with DocRouter Knowledge Base Chat. Answers come from your documents, with numbered sources linked to the page."
features:
  - icon: user
    title: "Plain-language questions:"
    text: "ask about a knowledge base, a case, or any documents you select on the Search page."
  - icon: sparkles
    title: "It searches for you:"
    text: "the model searches the documents, and searches again with other words when it needs to."
  - icon: document
    title: "Numbered sources:"
    text: "each fact cites a passage, like [1], linked to its document and page."
  - icon: lock
    title: "Kept in your browser:"
    text: "the conversation stays in your browser; **New chat** starts over."
best_practices:
  - title: "Index first:"
    text: "chat answers only from indexed documents; search once, or click **Make the scope searchable**, before you ask."
  - title: "Check the sources:"
    text: "open the cited pages for anything that matters."
  - title: "Troubleshoot with Search:"
    text: "if an answer is missing something, search for it; if Search doesn't find it, chat can't either."
  - title: "Start a new chat for a new topic:"
    text: "earlier questions then don't steer the next answer."
learn_more:
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Saved selections of documents" }
  - { title: "Search", url: "/docs/search/", text: "Find passages, and check what chat can use" }
  - { title: "REST API", url: "/docs/rest-api/", text: "The API reference, including chat" }
---

<div class="docs-compact" markdown="1">

Knowledge Base Chat answers questions about your documents. It searches the documents of a [knowledge base](/docs/knowledge-bases/), a case, or a selection on the [Search](/docs/search/) page, answers from what it finds, and cites each source with a link to its page.

## Get started

### Open the documents
{: .step data-step="1"}

Open a knowledge base, a case, or the **Search** page with the documents you want.

### Index them
{: .step data-step="2"}

On the **Search** tab, search once or click **Make the scope searchable**. Chat reads only documents that are indexed.

### Ask
{: .step data-step="3"}

On the **Chat** tab, type a question and press Enter. Follow-up questions continue the conversation.

## What it does

{% include icon-list-panel.html items=page.features %}

When only some of the documents are indexed, the answer says so. A knowledge base can have its own instructions for chat, for example the tone and length of the answers.

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## API

Chat is available through the API too. See the [REST API](/docs/rest-api/) page for authentication and the interactive API reference.

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
