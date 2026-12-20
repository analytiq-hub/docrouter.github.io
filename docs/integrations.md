---
layout: docs
title: "Integrations"
permalink: /docs/integrations/
description: "Connect DocRouter to n8n, Microsoft Power Automate, Temporal, Python/TypeScript SDKs, and AI coding tools like Claude Code, Cursor, and GitHub Copilot via MCP."
workflow:
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Built-in visual automation inside DocRouter" }
  - { title: "Workflow Platforms", url: "/docs/workflow-platforms/", text: "n8n, Power Automate, Temporal and REST, compared with Flows" }
  - { title: "n8n", url: "/docs/n8n/", text: "Community nodes for visual workflows" }
  - { title: "Power Automate", url: "/docs/power-automate/", text: "The DocRouter custom connector for Microsoft cloud flows" }
  - { title: "Temporal", url: "/docs/temporal/", text: "Durable, coded workflows" }
assistants:
  - { title: "MCP Server", url: "/docs/mcp/", text: "The DocRouter Model Context Protocol server" }
  - { title: "Claude Code", url: "/docs/claude-code/", text: "DocRouter from your terminal" }
  - { title: "Cursor", url: "/docs/cursor/", text: "DocRouter in the Cursor editor" }
  - { title: "GitHub Copilot", url: "/docs/github-copilot/", text: "Copilot Chat and the Copilot coding agent" }
developer:
  - { title: "REST API", url: "/docs/rest-api/", text: "Every DocRouter feature over HTTP" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Notifications when documents are processed" }
  - { title: "Python SDK", url: "/docs/python-sdk/", text: "Client library for Python" }
  - { title: "TypeScript SDK", url: "/docs/typescript-sdk/", text: "Client library for Node.js and the browser" }
---

<div class="docs-compact" markdown="1">

Connect DocRouter to workflow platforms and AI assistants, or build your own integration with the APIs and SDKs.

## Workflow tools

Automate document processing with the built-in Flows, or with an external platform.

{% include link-rows.html items=page.workflow %}

## AI assistants

Use DocRouter data directly from Claude Code, Cursor and GitHub Copilot, through the MCP server.

{% include link-rows.html items=page.assistants %}

## Developer tools

Build custom integrations with the REST API, webhooks and SDKs.

{% include link-rows.html items=page.developer %}

</div>
