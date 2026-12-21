---
layout: docs
title: "Quick Start — Get Extracting in Minutes"
permalink: /docs/quick-start/
description: "Get started with DocRouter in minutes. Create a tag, a schema and a prompt, upload a document, and see AI extraction results — from first upload to full API automation."
samples:
  - title: "Sample document"
    text: "A homeowners insurance application form"
    url: "/assets/files/Acord80_Homeowners_App.pdf"
    label: "PDF"
    download: true
  - title: "Sample schema"
    text: "The structured output for the prompt"
    url: "/assets/files/acord_clearance_search_schema.json"
    label: "JSON"
    download: true
  - title: "Sample prompt"
    text: "Extracts the applicant's name and address from the form"
    url: "/assets/files/acord_clearance_search_prompt.txt"
    label: "TXT"
    download: true
learn_more:
  - { title: "Tags", url: "/docs/tags/", text: "The routing that connects uploads to prompts" }
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured JSON output for extractions" }
  - { title: "Prompts", url: "/docs/prompts/", text: "Extraction instructions, and bulk runs" }
  - { title: "Configuration Agent", url: "/docs/configuration-agent/", text: "An agent that writes schemas, prompts and tags, and tests them" }
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Search and chat over a saved scope of documents" }
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Visual pipelines: split, OCR, LLM, connectors, delivery" }
---

<div class="docs-compact" markdown="1">

This guide takes you from your first document to full automation, in [DocRouter SaaS](https://app.docrouter.ai){: target="_blank" rel="noopener noreferrer"} or any DocRouter Community Edition install. Tags come first: a prompt runs on a document only when they share a tag, so setting up the tag, the schema and the prompt before you upload gives you results right away.

Watch it (1:45), or follow the steps below:

<div class="not-prose my-6 aspect-video rounded-xl overflow-hidden border border-slate-200 bg-[#1a2b4c]">
  <video class="w-full h-full" controls playsinline preload="metadata" poster="https://media.docrouter.ai/tutorials/quick-start-2026/poster-v1.jpg">
    <source src="https://media.docrouter.ai/tutorials/quick-start-2026/docrouter-quick-start-2026-v1.mp4" type="video/mp4">
    Your browser can't play this video. <a href="https://media.docrouter.ai/tutorials/quick-start-2026/docrouter-quick-start-2026-v1.mp4">Download it (MP4, 4 MB)</a>.
  </video>
</div>

1. [Create a tag](#create-a-tag)
2. [Create a schema](#create-a-schema)
3. [Create a prompt](#create-a-prompt)
4. [Upload a document](#upload-a-document)
5. [See the extraction results](#see-the-extraction-results)
6. [Improve the prompt](#improve-the-prompt)
7. [Process documents in bulk](#process-documents-in-bulk)
8. [Automate with the API](#automate-with-the-api)
9. [Automate with DocRouter Flows](#automate-with-docrouter-flows)

## What you'll need

An account in DocRouter SaaS or your own install, and these three files:

{% include link-rows.html items=page.samples %}

## Steps

The circles in the screenshots match the lettered sub-steps.

### Create a tag
{: .step data-step="1"}

The tag connects uploads to prompts: a prompt runs on every document that has one of its tags.

1. Go to **Tags** in the left sidebar.
2. Click **New tag**.
3. Enter a name, for example `insurance_application`. A color and a description are optional.
4. Click **Save**.
{: .substeps data-step="1"}

![The New tag dialog on the Tags page](/assets/images/quick-start/create-tag.webp){: .docs-shot}

### Create a schema
{: .step data-step="2"}

The schema defines the structure of the extracted data.

1. Go to **Schemas** in the left sidebar.
2. Click **New schema**.
3. Enter a name, for example `ACORD clearance search`.
4. Open the **JSON Schema** tab.
5. Paste the contents of the sample schema, replacing what's there.
6. Click **Save Schema**.
{: .substeps data-step="2"}

![The Create schema page with the sample schema pasted in](/assets/images/quick-start/create-schema.webp){: .docs-shot}

You can also build a schema field by field in the **Fields Editor**, or have AI write it: see [Schemas](/docs/schemas/).

### Create a prompt
{: .step data-step="3"}

The prompt holds the extraction instructions, and links the schema, the model and the tag.

1. Go to **Prompts** in the left sidebar.
2. Click **New prompt**.
3. Enter a name, for example `ACORD clearance search`.
4. Paste the contents of the sample prompt into the editor.
5. Choose a **Model**. A small, fast model such as Gemini Flash Lite works well for forms like this one.
6. Choose the **Schema** you created in step 2.
7. Under **Tags**, tick the tag you created in step 1. Without it, the prompt never runs.
8. Click **Save Prompt**.
{: .substeps data-step="3"}

![The Create prompt page with the name, instructions, model, schema and tag filled in](/assets/images/quick-start/create-prompt.webp){: .docs-shot}

### Upload a document
{: .step data-step="4"}

1. Go to **Documents** in the left sidebar.
2. Click **Upload documents**.
3. Select the sample PDF and click **Continue**; it's listed under **Selected files**.
4. Under **Tags**, tick the tag you created in step 1.
5. Click **Continue**, then **Upload**.
{: .substeps data-step="4"}

![The Tags & Metadata step of the upload, with the tag ticked](/assets/images/quick-start/upload-tags.webp){: .docs-shot}

You can also drop a file on the **Dashboard**; documents uploaded that way have no tags, so add the tag afterwards.

### See the extraction results
{: .step data-step="5"}

1. In **Documents**, wait for the state `llm completed` (a few seconds to a minute), then click the document's name.
2. On the **Extraction** tab, next to the document, expand the prompt's result to see the extracted fields.
{: .substeps data-step="5"}

![The document next to the extraction results](/assets/images/quick-start/extraction.webp){: .docs-shot}

### Improve the prompt
{: .step data-step="6"}

Review the extracted data against the document. Where a field is wrong or missing, make the prompt more specific (formats, which of several values to take, what to ignore) or adjust the schema's field descriptions, save, and choose **Run again** in the result's **⋯** menu. Repeat with a few more sample documents until the accuracy meets your needs.

The [Configuration Agent](/docs/configuration-agent/), in the **Chat** tab of a document, can do this for you: it revises the schema and the prompt, runs the extraction and checks the result, with your approval for each change.

### Process documents in bulk
{: .step data-step="7"}

- **Upload pre-tagged documents:** select many files at once and tick the tag at upload; the prompts with that tag run on every file.
- **Re-run an updated prompt:** filter or select the documents in **Documents**, then run the prompt on them. By default only the documents without a result for the current version of the prompt are processed. See [Bulk runs](/docs/prompts/#bulk-runs).

### Automate with the API
{: .step data-step="8"}

Connect DocRouter to your systems with the REST API. The key operations:

#### Upload documents with tags

```bash
curl -X POST https://app.docrouter.ai/fastapi/v0/teams/YOUR_TEAM_ID/documents \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "documents": [{
      "name": "application.pdf",
      "content": "BASE64_ENCODED_CONTENT",
      "tag_ids": ["YOUR_TAG_ID"],
      "metadata": {"source": "api_upload"}
    }]
  }'
```

#### List documents and check their status

```bash
# List documents
curl -X GET "https://app.docrouter.ai/fastapi/v0/teams/YOUR_TEAM_ID/documents?skip=0&limit=10" \
  -H "Authorization: Bearer YOUR_API_KEY"

# Get one document
curl -X GET https://app.docrouter.ai/fastapi/v0/teams/YOUR_TEAM_ID/documents/DOCUMENT_ID \
  -H "Authorization: Bearer YOUR_API_KEY"
```

#### Retrieve the extraction results

```bash
# The LLM extraction result (when the state is "llm_completed")
curl -X GET https://app.docrouter.ai/fastapi/v0/teams/YOUR_TEAM_ID/llm/result/DOCUMENT_ID \
  -H "Authorization: Bearer YOUR_API_KEY"

# All the results for a document
curl -X GET https://app.docrouter.ai/fastapi/v0/teams/YOUR_TEAM_ID/llm/results/DOCUMENT_ID/download \
  -H "Authorization: Bearer YOUR_API_KEY"
```

A document moves through these states:

| State | Meaning |
|---|---|
| `uploaded` | Uploaded, OCR pending |
| `ocr_processing` | OCR in progress |
| `ocr_completed` | OCR complete, LLM extraction pending |
| `llm_processing` | LLM extraction in progress |
| `llm_completed` | Processing complete, results available |
| `llm_failed` | Processing failed |
{: .minimal-table}

Details: [REST API](/docs/rest-api/) and [Python SDK](/docs/python-sdk/).

### Automate with DocRouter Flows
{: .step data-step="9"}

Build a visual pipeline that runs when documents are uploaded: split, OCR, LLM extraction, and optional downstream steps.

<div class="docs-split" markdown="1">
<div markdown="1">

1. Open **Flows** in the left sidebar → **Create flow**.
2. Add a **Document event trigger**. Set the event to `document.uploaded` and filter by the tag from step 1.
3. Add **Document Split** → **Run LLM**, and **Document Split** → **Run OCR**. Connect the OCR output to the LLM node's second input.
4. In **Run LLM**, select the prompt you created in step 3.
5. Click **Save**, then **Activate**, and upload a document with the tag. Open **Executions** and click each node to see its input and output.

Connector triggers (Gmail, Drive), post-processing code and human-in-the-loop patterns: see [DocRouter Flows](/docs/flows/).

</div>
<div markdown="1">

![DocRouter Flows canvas with Gmail trigger, Document Split, OCR, LLM, and HTTP nodes](/assets/images/docrouter_flow_post_to_erp_or_db.png){: .docs-shot}

</div>
</div>

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
