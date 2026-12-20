---
layout: docs
title: "Quick Start — Get Extracting in Minutes"
permalink: /docs/quick-start/
description: "Get started with DocRouter in minutes. Create a tag, write a prompt, upload a document, and see AI extraction results — from first upload to full API automation."
samples:
  - title: "Sample document"
    text: "A homeowners insurance application form"
    url: "/assets/files/Acord80_Homeowners_App.pdf"
    label: "PDF"
    download: true
  - title: "Sample prompt"
    text: "Extracts the fields of the insurance form"
    url: "/assets/files/acord_clearance_search_prompt.txt"
    label: "TXT"
    download: true
  - title: "Sample schema"
    text: "The structured output for the prompt"
    url: "/assets/files/acord_clearance_search_schema.json"
    label: "JSON"
    download: true
learn_more:
  - { title: "Tags", url: "/docs/tags/", text: "The routing that connects uploads to prompts" }
  - { title: "Prompts", url: "/docs/prompts/", text: "Extraction instructions for your documents" }
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured JSON output for extractions" }
  - { title: "Configuration Agent", url: "/docs/configuration-agent/", text: "An agent that writes schemas, prompts and tags, and tests them" }
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Reference context, and Knowledge Base Chat" }
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Visual pipelines: split, OCR, LLM, connectors, delivery" }
---

<div class="docs-compact" markdown="1">

This guide takes you from your first document to full automation, in [DocRouter SaaS](https://app.docrouter.ai){: target="_blank" rel="noopener noreferrer"} or any DocRouter Community Edition install. Tags come first: a prompt runs on a document only when they share a tag, so setting up the tag and prompt before you upload gives you results right away.

1. [Create a tag and a prompt](#create-a-tag-and-a-prompt)
2. [Upload your first document](#upload-your-first-document)
3. [See the extraction results](#see-the-extraction-results)
4. [Improve the prompt](#improve-the-prompt)
5. [Process documents in bulk](#process-documents-in-bulk)
6. [Automate with the API](#automate-with-the-api)
7. [Automate with DocRouter Flows](#automate-with-docrouter-flows)

## What you'll need

{% include link-rows.html items=page.samples %}

## Steps

### Create a tag and a prompt
{: .step data-step="1"}

Set up the tag and the prompt first, so documents are processed as soon as they are uploaded.

<div class="docs-split" markdown="1">
<div markdown="1">

#### Create a tag

1. Go to **Tags** in the left sidebar.
2. Click **Create Tag**.
3. Enter a descriptive name, for example `invoice`.
4. Click **Save tag**.

</div>
<div markdown="1">

![Create Tag dialog](/assets/images/create_tag.png){: .docs-shot}

</div>
</div>

<div class="docs-split" markdown="1">
<div markdown="1">

#### Create a prompt

1. Go to **Prompts** in the left sidebar.
2. Click **Create Prompt**.
3. Enter a name and the instructions for the AI.
4. Assign the tag you just created. Without it, the prompt never runs.
5. Click **Save prompt**.

</div>
<div markdown="1">

![Create Prompt screen](/assets/images/create_prompt.png){: .docs-shot}

</div>
</div>

### Upload your first document
{: .step data-step="2"}

<div class="docs-split" markdown="1">
<div markdown="1">

1. Click **Upload Document**.
2. Select your file.
3. In the **Tags** dropdown, select the tag you created in step 1.
4. Click **Continue**.

</div>
<div markdown="1">

![Upload Documents screen](/assets/images/upload_file.png){: .docs-shot}

</div>
</div>

### See the extraction results
{: .step data-step="3"}

<div class="docs-split" markdown="1">
<div markdown="1">

1. Wait for the status `llm_completed`.
2. Click the document name.
3. Open the **Extractions** tab to see the structured data.

</div>
<div markdown="1">

![Extractions results view](/assets/images/extractions2.png){: .docs-shot}

</div>
</div>

### Improve the prompt
{: .step data-step="4"}

Specific instructions give more accurate results. For example:

```text
Extract the following information from this invoice:
- Invoice number
- Invoice date (format: YYYY-MM-DD)
- Vendor/supplier name
- Total amount
- All line items with descriptions, quantities, unit prices, and totals

Format the response as JSON matching the provided schema.
Be precise with numbers and dates.
```

Then iterate: test with sample documents, review the extracted data, refine the [schema](/docs/schemas/) and the prompt, and repeat until the accuracy meets your requirements.

### Process documents in bulk
{: .step data-step="5"}

<div class="docs-split" markdown="1">
<div markdown="1">

#### Upload pre-tagged documents

1. Set the tag at upload time.
2. The prompts with that tag run automatically on every file.

</div>
<div markdown="1">

![Bulk upload with tags assigned](/assets/images/upload_files_bulk.png){: .docs-shot}

<p class="docs-caption">Upload many files at once and tag them, so the prompts run automatically.</p>

</div>
</div>

<div class="docs-split" markdown="1">
<div markdown="1">

#### Re-run an updated prompt

1. Open the **Documents** list and filter by the prompt's tag.
2. Click **Actions** → **Run LLM**.
3. Select the updated prompt and confirm, to run it on all the filtered documents.
4. Monitor the progress, and re-run as you change the prompt or schema.

</div>
<div markdown="1">

![Bulk actions to run a prompt on many documents](/assets/images/bulk_actions.png){: .docs-shot}

<p class="docs-caption">Bulk actions apply an updated prompt to many documents at once.</p>

</div>
</div>

### Automate with the API
{: .step data-step="6"}

Connect DocRouter to your systems with the REST API. The key operations:

#### Upload documents with tags

```bash
curl -X POST https://app.docrouter.ai/fastapi/v0/orgs/YOUR_ORG_ID/documents \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "documents": [{
      "name": "fi.pdf",
      "content": "BASE64_ENCODED_CONTENT",
      "tag_ids": ["invoice_tag_id"],
      "metadata": {"source": "api_upload"}
    }]
  }'
```

#### List documents and check their status

```bash
# List documents
curl -X GET "https://app.docrouter.ai/fastapi/v0/orgs/YOUR_ORG_ID/documents?skip=0&limit=10" \
  -H "Authorization: Bearer YOUR_API_KEY"

# Get one document
curl -X GET https://app.docrouter.ai/fastapi/v0/orgs/YOUR_ORG_ID/documents/DOCUMENT_ID \
  -H "Authorization: Bearer YOUR_API_KEY"
```

#### Retrieve the extraction results

```bash
# The LLM extraction result (when the state is "llm_completed")
curl -X GET https://app.docrouter.ai/fastapi/v0/orgs/YOUR_ORG_ID/llm/result/DOCUMENT_ID \
  -H "Authorization: Bearer YOUR_API_KEY"

# All the results for a document
curl -X GET https://app.docrouter.ai/fastapi/v0/orgs/YOUR_ORG_ID/llm/results/DOCUMENT_ID/download \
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
{: .step data-step="7"}

Build a visual pipeline that runs when documents are uploaded: split, OCR, LLM extraction, and optional downstream steps.

<div class="docs-split" markdown="1">
<div markdown="1">

1. Open **Flows** in the left sidebar → **Create flow**.
2. Add a **Document event trigger**. Set the event to `document.uploaded` and filter by the tag from step 1.
3. Add **Document Split** → **Run OCR** → **Run LLM**. Connect the OCR output to the LLM node's second input.
4. In **Run LLM**, select the prompt you created in step 1.
5. Click **Execute workflow**, then click each node to inspect its inputs and outputs in the execution log.

Connector triggers (Gmail, Drive), post-processing code and human-in-the-loop patterns: see [DocRouter Flows](/docs/flows/).

</div>
<div markdown="1">

![DocRouter Flows canvas with Gmail trigger, Document Split, OCR, LLM, and HTTP nodes](/assets/images/docrouter_flow_post_to_erp_or_db.png){: .docs-shot}

</div>
</div>

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
