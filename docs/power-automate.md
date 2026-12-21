---
layout: docs
title: "DocRouter Microsoft Power Automate Integration"
permalink: /docs/power-automate/
description: "Use DocRouter from Microsoft Power Automate with the open-source DocRouter Organization custom connector. Deploy with paconn and follow the sandbox sample flow on GitHub."
related:
  - { title: "n8n", url: "/docs/n8n/", text: "Community nodes for the same APIs in n8n" }
  - { title: "Workflow Platforms", url: "/docs/workflow-platforms/", text: "Webhooks and automation overview" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Event types and payloads" }
  - { title: "Integrations", url: "/docs/integrations/", text: "All integration options" }
---

<div class="docs-compact" markdown="1">

**Microsoft Power Automate** (cloud flows) connects to DocRouter through the **DocRouter Organization** custom connector—an independent-publisher connector that wraps the team-scoped [REST API]({{ '/docs/rest-api/' | relative_url }}) (`/v0/teams/{team_id}/...`), like the [n8n nodes]({{ '/docs/n8n/' | relative_url }}).

**Compatibility:** the published connector still calls the organization API (`/v0/orgs/...`), which DocRouter Community Edition replaced with the team API (see [Migrating from organizations](/docs/rest-api/#migrating-from-organizations)); the knowledge base API changed as well. The connector is being updated for both. Until then it keeps its current name (**DocRouter Organization**) and doesn't work with a DocRouter release that uses teams.

## Open-source connector

The connector source, OpenAPI definition, C# script (team ID injection), and helper scripts live on GitHub:

**[github.com/analytiq-hub/power-automate-docrouter](https://github.com/analytiq-hub/power-automate-docrouter)**

- Deploy with the Power Platform CLI (**`paconn`**) using `create.sh` / `update.sh`.
- Authentication: a DocRouter **team token** (API key) and **team ID**. The current connector labels them **Organization Token** and **Organization ID**.

## Sandbox sample flow

The repo README documents a small reference flow you can reproduce in Power Automate: **manual trigger** → get file content from your storage connector → **Upload Document** to DocRouter (file name + Base64). Full setup steps are in the README: **[Sandbox sample flow →](https://github.com/analytiq-hub/power-automate-docrouter#sandbox-sample-flow)**

![Power Automate flow: manual trigger, get file metadata, get file content, Upload Document to DocRouter]({{ '/assets/images/power-automate-sandbox-flow.png' | relative_url }}){: .docs-shot}

## DocRouter actions in Power Automate

When you add an action from **DocRouter Organization RC1**, the designer lists the operations of its OpenAPI definition (documents, tags, prompts, OCR, LLM, knowledge bases, webhooks, and more).

![DocRouter Organization RC1 actions listed in the Power Automate add-an-action panel]({{ '/assets/images/power-automate-connector-actions.png' | relative_url }}){: .docs-shot}

## Capabilities

The connector exposes DocRouter operations for documents (upload, list, get, update, delete), tags, prompts, schemas, knowledge bases, OCR, LLM extraction, and webhook triggers—aligned with the [REST API]({{ '/docs/rest-api/' | relative_url }}) surface for teams.

## Related

{% include link-rows.html items=page.related %}

</div>
