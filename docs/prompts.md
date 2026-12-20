---
layout: docs
title: "Prompts"
permalink: /docs/prompts/
description: "Write AI extraction prompts in DocRouter to pull structured data from any document. Link prompts to tags for automatic processing whenever documents are uploaded."
features:
  - icon: document
    title: "Clear instructions:"
    text: "describe exactly what data to extract."
  - icon: table
    title: "Schema integration:"
    text: "optionally link a [schema](/docs/schemas/) for structured JSON output."
  - icon: tag
    title: "Tag-based routing:"
    text: "connect the prompt to [tags](/docs/tags/) so it runs automatically."
  - icon: sparkles
    title: "Model selection:"
    text: "choose from OpenAI, Anthropic, Gemini and the other configured providers."
best_practices:
  - title: "Be specific:"
    text: "describe each field to extract, include format requirements, and mention edge cases."
  - title: "Give examples and counter-examples:"
    text: "show what to extract and what to ignore, to resolve ambiguity."
  - title: "Reference schemas:"
    text: "when using a schema, mention it in the prompt and point out the important fields."
  - title: "Use tags strategically:"
    text: "link prompts to document-type tags (for example `invoice`, `receipt`) for automatic processing."
  - title: "Monitor and iterate:"
    text: "review extraction results, find corner cases, and update the prompt to handle them."
learn_more:
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured output formats" }
  - { title: "Tags", url: "/docs/tags/", text: "Organize documents and trigger prompts automatically" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Create and manage prompts programmatically" }
---

<div class="docs-compact" markdown="1">

Prompts are the instructions that tell an AI model which information to extract from your documents, and how to format it.

## Get started

### Create a prompt
{: .step data-step="1"}

Write clear instructions describing the data to extract.

### Link tags and a schema
{: .step data-step="2"}

Attach **tags** so the prompt runs automatically, and optionally a **schema** for structured output.

### Upload documents
{: .step data-step="3"}

When documents with matching tags are uploaded, the prompt runs and extracts the data.

## What a prompt does

{% include icon-list-panel.html items=page.features %}

## Managing prompts

| Task | How |
|---|---|
| Create a prompt | **Prompts** in the sidebar → **Create Prompt**; write the instructions and link tags and a schema |
| Choose a model | Pick a model per prompt, or keep the deployment's default model; weigh speed, cost and complexity |
| Re-run after a change | Filter the document list by tag, then **Actions → Run LLM** |
{: .minimal-table}

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Iteration and monitoring

High extraction accuracy comes from iterating on the prompt.

### Examples and counter-examples

Models do much better when they know both what to look for and what to skip.

- **Example:** "Extract the 'Total Amount', which is the final sum at the bottom of the invoice."
- **Counter-example:** "Ignore 'Subtotal' or 'Balance Forward' amounts. Do not extract tax-only line items as the total."

### Corner cases

As you process more documents, you'll meet edge cases that need specific instructions.

1. **Review results:** check the extraction results across a range of documents.
2. **Find failures:** look for patterns where the model misread a field or missed information.
3. **Update the prompt:** add specific IF/THEN instructions, for example:
   - "If the document is a credit memo instead of an invoice, extract the total as a negative number."
   - "When multiple addresses are present, use the 'Remit To' address for the vendor location."
4. **Re-run in bulk:** use **Actions** in the document list to run the updated prompt on existing documents and confirm the fix.

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
