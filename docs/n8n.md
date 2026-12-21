---
layout: docs
title: "DocRouter n8n Integration — Automate Workflows"
permalink: /docs/n8n/
description: "Connect DocRouter to n8n with community nodes. Automate document workflows visually — integrate with Gmail, ERP, CRM, and databases using n8n-nodes-docrouter."
related:
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Built-in visual automation inside DocRouter" }
  - { title: "Power Automate", url: "/docs/power-automate/", text: "Custom connector for Microsoft Power Automate" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Event types, payloads, authentication" }
  - { title: "Workflow Platforms", url: "/docs/workflow-platforms/", text: "Overview of workflow options" }
  - { title: "Integrations", url: "/docs/integrations/", text: "All integration options" }
---

<div class="docs-compact" markdown="1">

n8n is a visual workflow tool. Use it to connect DocRouter to other apps and services (ERP, CRM, email, databases).

If you want visual workflow automation **inside DocRouter** without a separate n8n instance, see [DocRouter Flows]({{ '/docs/flows/' | relative_url }}).

If you use **Microsoft Power Automate** instead, see the [Power Automate integration]({{ '/docs/power-automate/' | relative_url }}) page for the DocRouter Organization custom connector and a [sandbox sample flow on GitHub](https://github.com/analytiq-hub/power-automate-docrouter#sandbox-sample-flow).

## DocRouter nodes

- **Package:** [n8n-nodes-docrouter](https://www.npmjs.com/package/n8n-nodes-docrouter) — community nodes and credentials for Documents, Tags, Prompts, Schemas, Knowledge Base, Webhooks, and more.
- **Install:** In n8n: **Settings → Community Nodes → Install**, enter `n8n-nodes-docrouter`. Or: `npm install n8n-nodes-docrouter` and restart n8n.
- **Credentials:** Create a team token in DocRouter (**Settings → Team → API tokens**; see [REST API](/docs/rest-api/#authentication)), then add a **DocRouter Organization API** credential in n8n.

**Compatibility:** the nodes still call the organization API (`/v0/orgs/...`), which DocRouter Community Edition replaced with the team API (`/v0/teams/...`, see [Migrating from organizations](/docs/rest-api/#migrating-from-organizations)); the knowledge base API changed as well. The nodes are being updated for both. Until then, their names ("DocRouter Organization") stay as they are, and they don't work with a DocRouter release that uses teams.

For install steps, examples (e.g. Gmail → DocRouter, webhook triggers), and usage, see [How We Built the DocRouter n8n Nodes With Cursor]({{ site.baseurl }}{% post_url 2026-01-31-how-we-built-docrouter-n8n-nodes-with-cursor %}).

<a href="{{ site.baseurl }}{% post_url 2026-01-31-how-we-built-docrouter-n8n-nodes-with-cursor %}" class="not-prose block max-w-md my-6"><img src="{{ '/assets/images/n8n_gmail_to_docrouter.png' | relative_url }}" alt="Gmail to DocRouter workflow in n8n" class="w-full rounded-lg border border-slate-200"></a>

## Webhooks + n8n

Use a **DocRouter Webhook** trigger node in n8n, or create a generic Webhook node and paste its URL into **DocRouter → Settings → Team → Webhooks**. Select events such as `llm.completed` to receive extracted data. Use other n8n nodes to send that JSON to your ERP, CRM, or database.

## Related

{% include link-rows.html items=page.related %}

</div>
