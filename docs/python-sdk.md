---
layout: docs
title: "DocRouter Python SDK Reference"
permalink: /docs/python-sdk/
description: "Use the DocRouter Python SDK to automate document processing, OCR, and LLM extraction. Install from PyPI and integrate structured data workflows into your Python apps."
links:
  - { title: "Onboarding notebook", url: "https://colab.research.google.com/github/analytiq-hub/docrouter.github.io/blob/main/notebooks/python_sdk/onboarding.ipynb", text: "A runnable Google Colab walkthrough" }
  - { title: "Source code", url: "https://github.com/analytiq-hub/doc-router/tree/main/packages/python/sdk", text: "The SDK in the open-source doc-router repository" }
modules:
  - icon: document
    title: "Documents:"
    text: "list with filters, upload, get details, update and delete."
  - icon: table
    title: "OCR:"
    text: "text for a document or a page, blocks with positions, and OCR metadata."
  - icon: sparkles
    title: "LLM:"
    text: "list models, run extraction, get, update and verify results, delete results."
  - icon: check
    title: "Schemas:"
    text: "create, list, get, update and delete schemas, and validate data against them."
  - icon: document
    title: "Prompts:"
    text: "create, list, get, update and delete prompts."
  - icon: tag
    title: "Tags:"
    text: "create, list, update and delete tags."
---

<div class="docs-compact" markdown="1">

{% include edition-note.html %}

The DocRouter Python SDK gives your Python code access to documents, OCR, LLM extraction, schemas, prompts and tags, so you can automate document workflows and pull structured data into your applications.

{% include link-rows.html items=page.links %}

## Get started

### Install the SDK
{: .step data-step="1"}

```bash
pip install docrouter-sdk
```

### Find your organization ID
{: .step data-step="2"}

It's in the app's URL: `https://app.docrouter.ai/orgs/<docrouter_org_id>`.

### Create an organization token
{: .step data-step="3"}

In your organization settings; see [REST API authentication](/docs/rest-api/#authentication).

### Make your first calls
{: .step data-step="4"}

Point the client at `https://app.docrouter.ai/fastapi` (or your own deployment). The [onboarding notebook](https://colab.research.google.com/github/analytiq-hub/docrouter.github.io/blob/main/notebooks/python_sdk/onboarding.ipynb){: target="_blank" rel="noopener noreferrer"} walks through authentication, listing documents and tags, running LLM extraction and more, end to end.

## Modules

{% include icon-list-panel.html items=page.modules %}

</div>
