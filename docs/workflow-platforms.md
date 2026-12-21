---
layout: docs
title: "Workflow Platforms"
permalink: /docs/workflow-platforms/
description: "Connect DocRouter to external workflow platforms (n8n, Microsoft Power Automate, Temporal, webhooks and custom backends) or use the built-in DocRouter Flows."
platforms:
  - { title: "n8n", url: "/docs/n8n/", text: "Visual workflows with community nodes; the package, install, credentials and webhooks" }
  - { title: "Microsoft Power Automate", url: "/docs/power-automate/", text: "The open-source DocRouter custom connector, deployed with paconn (being updated for the team API)" }
  - { title: "Temporal", url: "/docs/temporal/", text: "Durable, coded orchestration: classify pages, group them, process each group" }
  - { title: "REST API and webhooks", url: "/docs/rest-api/", text: "Zapier, Make, custom scripts or your own backend" }
learn_more:
  - { title: "Architecture", url: "/docs/architecture/", text: "System overview, the document pipeline and the Flows runtime" }
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Built-in visual automation" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Product event notifications" }
  - { title: "Integrations", url: "/docs/integrations/", text: "All integration options" }
---

<div class="docs-compact" markdown="1">

Connect DocRouter to an external workflow platform, or use the built-in [DocRouter Flows](/docs/flows/). This page compares the options and introduces the platform guides.

- **Built-in:** [DocRouter Flows](/docs/flows/): a visual canvas, document-native nodes, connectors and execution logs.
- **External:** n8n, Power Automate, Temporal, webhooks, the REST API and the SDKs.

## Choose an approach

| Goal | Use |
|---|---|
| Visual pipelines inside DocRouter (OCR, LLM, Gmail, ERP POST) | [DocRouter Flows](/docs/flows/) |
| Tag → prompt extraction without a canvas | [Quick Start](/docs/quick-start/) |
| Notify your backend when extraction completes | [Webhooks](/docs/webhooks/) |
| n8n community nodes and hundreds of SaaS connectors | [n8n](/docs/n8n/) |
| Microsoft Power Platform cloud flows | [Power Automate](/docs/power-automate/) |
| Durable coded orchestration with custom logic | [Temporal](/docs/temporal/) |
| Zapier, Make, or any REST client | [REST API](/docs/rest-api/) |
{: .minimal-table}

## DocRouter Flows (built-in)

**DocRouter Flows** is the first-party visual workflow editor: a node-and-canvas interface with document-native nodes (Split, OCR, LLM), connector triggers (Gmail, Drive and more), code nodes and HTTP request nodes. No separate n8n or Temporal installation is needed.

See [DocRouter Flows](/docs/flows/) for concepts, a quick start, connector setup and example recipes, and the blog post [DocRouter Flows: Visual Workflow Automation for Intelligent Document Processing]({{ site.baseurl }}{% post_url 2026-06-21-docrouter-flows-visual-workflow-automation-for-intelligent-document-processing %}).

## External platforms

{% include link-rows.html items=page.platforms %}

Any tool that speaks REST can work with DocRouter: configure [webhooks](/docs/webhooks/) to receive events, and use the [REST API](/docs/rest-api/) to upload documents, list results and manage resources. For visual pipelines without writing workflow code, prefer [DocRouter Flows](/docs/flows/).

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
