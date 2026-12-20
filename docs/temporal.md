---
layout: docs
title: "DocRouter Temporal Integration — Durable Workflows"
permalink: /docs/temporal/
description: "Integrate DocRouter with Temporal for durable document workflow orchestration. Classify, group, and process multi-page documents with retryable, scalable workflows."
related:
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Built-in visual automation (alternative to coded Temporal workflows)" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Event types, payloads, authentication" }
  - { title: "Workflow Platforms", url: "/docs/workflow-platforms/", text: "Overview of workflow options" }
  - { title: "Integrations", url: "/docs/integrations/", text: "All integration options" }
---

<div class="docs-compact" markdown="1">

Temporal is for **coded workflows** where you need durable orchestration—e.g. classify pages, group them by class, then process each group with DocRouter.

**Use it when** documents must be split, classified, grouped, and processed by group (e.g. multi-page surgery schedules, batch processing by type), and you need custom retry semantics or long-running workflow code you own.

For **visual** document pipelines inside DocRouter (canvas, OCR/LLM nodes, connectors), use [DocRouter Flows]({{ '/docs/flows/' | relative_url }}) instead.

## How it fits with DocRouter

- Configure [webhooks]({{ '/docs/webhooks/' | relative_url }}) in DocRouter and point them at your Temporal workflow (or a small HTTP handler that forwards to Temporal).
- Use Temporal **signals** to wait for the `llm.completed` webhook, then continue with validation, human-in-the-loop steps, or downstream integrations.
- Your workflow code calls the DocRouter [REST API]({{ '/docs/rest-api/' | relative_url }}) to upload documents, list results, and manage resources.

For a full walkthrough, see [How to create document workflows with Temporal and DocRouter.AI]({{ site.baseurl }}{% post_url 2025-12-25-how-to-create-document-workflows-with-temporal-and-docrouter-ai %}).

## Related

{% include link-rows.html items=page.related %}

</div>
