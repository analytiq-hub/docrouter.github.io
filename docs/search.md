---
layout: docs
title: "Search"
permalink: /docs/search/
description: "Search the text of your DocRouter documents by words and by meaning. Choose the documents by case, tags, document fields or upload dates."
best_practices:
  - title: "Narrow the selection:"
    text: "a case or a tag is usually enough, and a search covers at most a few thousand pages."
  - title: "Search numbers as they are written:"
    text: "policy, claim and invoice numbers are found by their words; results labelled **Words** contain them."
  - title: "Ask questions for meaning:"
    text: "a question in plain language also finds passages that say the same thing in other words."
  - title: "Save what you reuse:"
    text: "**Save as a knowledge base** keeps the selection for the team, for chat and for prompts."
learn_more:
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Saved selections of documents, to search and chat with" }
  - { title: "Knowledge Base Chat", url: "/docs/chat-agents/", text: "Ask questions over the same documents" }
---

<div class="docs-compact" markdown="1">

**Search** finds passages in your documents. You choose which documents to search, type words or a question, and get the matching passages, each linked to its page.

## How to search

### Open Search
{: .step data-step="1"}

**Search** in the sidebar. A case and a knowledge base also have a **Search** tab, which searches their documents.

### Choose the documents
{: .step data-step="2"}

Under **What to search**, select by:

- **Case**: the documents of one case;
- **Tags**: documents with any, or all, of the tags you pick;
- **Document fields**: a metadata value, such as a policy number;
- **Upload dates**: a date range.

The parts you fill in are combined: a document must match all of them.

### Search
{: .step data-step="3"}

Type words, a number or a question, and click **Search**. Documents that aren't indexed yet are indexed first; the line under the search box says how many are searchable.

### Save it, or chat
{: .step data-step="4"}

**Save as a knowledge base** keeps the selection. The **Chat** tab answers questions from the same documents.

## The results

Each match is a card, best first. It shows the document and page (a link opens the document on that page), and the lines around the words you searched, highlighted. A label says how it was found: **Words**, **Meaning** (it may not contain your words), or both. **Show whole passage** opens the full passage, and **Show text before** and **Show text after** show what comes next to it.

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
