---
layout: docs
title: "DocRouter MCP Server — AI Assistant Integration"
permalink: /docs/mcp/
description: "The DocRouter MCP Server lets AI assistants manage documents, schemas, and prompts via the Model Context Protocol — works with Claude Code, Cursor, and Copilot."
links:
  - { title: "Source code", url: "https://github.com/analytiq-hub/doc-router/tree/main/packages/typescript/mcp", text: "The MCP server in the open-source doc-router repository" }
  - { title: "npm package", url: "https://www.npmjs.com/package/@docrouter/mcp", text: "@docrouter/mcp" }
abilities:
  - icon: document
    title: "Documents:"
    text: "upload, list, update and delete documents, and group them into cases."
  - icon: table
    title: "OCR:"
    text: "the OCR text and structured OCR blocks."
  - icon: sparkles
    title: "LLM extraction:"
    text: "run it and retrieve the results."
  - icon: tag
    title: "Configuration:"
    text: "manage tags, prompts, schemas and forms."
  - icon: user
    title: "Chat:"
    text: "LLM chat, and the list of available models."
  - icon: check
    title: "Built-in help:"
    text: "`help()`, `help_prompts()`, `help_schemas()` and `help_forms()` give your assistant detailed usage and the current list of tools."
learn_more:
  - { title: "Claude Code", url: "/docs/claude-code/", text: "Use the MCP server from Claude Code" }
  - { title: "Cursor", url: "/docs/cursor/", text: "Use the MCP server from Cursor" }
  - { title: "GitHub Copilot", url: "/docs/github-copilot/", text: "Use the MCP server from GitHub Copilot" }
  - { title: "REST API", url: "/docs/rest-api/", text: "The HTTP endpoints the MCP server calls" }
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Retrieval context for extraction and chat" }
  - { title: "Knowledge Base Chat", url: "/docs/chat-agents/", text: "Chat experiences on top of DocRouter" }
---

<div class="docs-compact" markdown="1">

The DocRouter MCP server lets AI assistants work with DocRouter directly through the Model Context Protocol: manage and retrieve documents, run extraction, and configure schemas, prompts and forms.

{% include link-rows.html items=page.links %}

## Get started

### Install
{: .step data-step="1"}

You need Node.js 18 or later.

```bash
npm install -g @docrouter/mcp
```

Check the installation:

```bash
which docrouter-mcp
docrouter-mcp --help
```

### Configure your assistant
{: .step data-step="2"}

| Assistant | Where |
|---|---|
| Cursor | A `.mcp.json` file; see [Cursor](/docs/cursor/) |
| Claude Code | Its MCP configuration; see [Claude Code](/docs/claude-code/) |
| Claude Desktop | `claude_desktop_config.json` |
| GitHub Copilot | VS Code MCP settings or the coding agent settings; see [GitHub Copilot](/docs/github-copilot/) |
{: .minimal-table}

```json
{
  "mcpServers": {
    "docrouter": {
      "command": "docrouter-mcp",
      "env": {
        "DOCROUTER_API_URL": "https://app.docrouter.ai/fastapi",
        "DOCROUTER_TEAM_API_TOKEN": "your-team-api-token"
      }
    }
  }
}
```

Replace `your-team-api-token` with your **team API token** (**Settings → Team → API tokens**). The team ID is resolved from the token automatically. These variable names are those of MCP server 2.0.0; earlier versions read `DOCROUTER_ORG_API_TOKEN`. For your own deployment, set `DOCROUTER_API_URL` to its `/fastapi` URL.

### Ask your assistant
{: .step data-step="3"}

Some example prompts:

```text
Create a schema for extracting invoices with these fields:
- invoice_number (string, required)
- date (string, format: date)
- total_amount (number, required)
- vendor_name (string)
- line_items (array of objects). The line_items object:
  - description
  - quantity
  - unit_price
  - total
```

```text
Update the invoice schema to add a new optional field:
- payment_terms (string)
```

```text
Create a prompt for extracting invoice data from documents.
Configure it with the invoice schema, and tag it with a tag named 'green'.
```

```text
Update the invoice extraction prompt to ensure the date is in YYYY-MM-DD format.
```

## What the server can do

{% include icon-list-panel.html items=page.abilities %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
