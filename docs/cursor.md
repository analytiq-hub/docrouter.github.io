---
layout: docs
title: "Cursor Integration"
permalink: /docs/cursor/
description: "Integrate DocRouter with Cursor via MCP. Search, read, and manage your documents directly from the Cursor AI editor using the Model Context Protocol."
features:
  - icon: database
    title: "Direct data access:"
    text: "build frontend or backend logic with real extraction results as context."
  - icon: table
    title: "Schema management:"
    text: "update DocRouter schemas without leaving the editor."
  - icon: refresh
    title: "Rapid prototyping:"
    text: "see how prompt changes affect your application's data."
best_practices:
  - title: "Secure credentials:"
    text: "keep the API token in Cursor's environment variables."
  - title: "Use real data:"
    text: "actual extraction results make for more accurate application logic."
  - title: "Iterate quickly:"
    text: "try schema changes and prompt variations without switching tools."
learn_more:
  - { title: "MCP Server", url: "/docs/mcp/", text: "The DocRouter MCP server and its tools" }
  - { title: "Claude Code", url: "/docs/claude-code/", text: "The same integration for Claude Code" }
  - { title: "GitHub Copilot", url: "/docs/github-copilot/", text: "The same integration for GitHub Copilot" }
  - { title: "REST API", url: "/docs/rest-api/", text: "The API reference" }
---

<div class="docs-compact" markdown="1">

Connect Cursor to DocRouter through the DocRouter [MCP server](/docs/mcp/), and Cursor's AI can search, read and manage your documents and extraction schemas: useful when you build applications on DocRouter's structured data.

## Get started

### Install the MCP server
{: .step data-step="1"}

```bash
npm install -g @docrouter/mcp
```

### Add it to Cursor
{: .step data-step="2"}

1. Open Cursor **Settings** (Cmd+,) → **Features** → **MCP**.
2. Click **+ Add New MCP Server** and enter:
   - **Name:** `DocRouter`
   - **Type:** `command`
   - **Command:** `docrouter-mcp`

### Add your credentials
{: .step data-step="3"}

Set the environment variable `DOCROUTER_TEAM_API_TOKEN` to your team API token (**Settings → Team → API tokens**). The team ID is resolved from the token automatically. This is the variable MCP server 2.0.0 reads.

### Use DocRouter from Cursor
{: .step data-step="4"}

In Cursor Chat (Cmd+L) or Composer (Cmd+I), ask, for example:

- "Show me the schema for 'Invoices'."
- "Download the extraction results for the latest document."
- "Create a new prompt that uses the 'Receipt' tag."

## What it gives you

{% include icon-list-panel.html items=page.features %}

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
