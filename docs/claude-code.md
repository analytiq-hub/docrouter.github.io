---
layout: docs
title: "Claude Code Integration"
permalink: /docs/claude-code/
description: "Manage DocRouter documents, schemas, and prompts directly from your terminal with the Claude Code MCP integration. Install in minutes using the Model Context Protocol."
features:
  - icon: server
    title: "From the terminal:"
    text: "work with DocRouter without leaving it."
  - icon: sparkles
    title: "AI-powered automation:"
    text: "have Claude script complex document processing tasks."
  - icon: document
    title: "Context-aware:"
    text: "Claude can use your document data to help write code or documentation."
best_practices:
  - title: "Secure credentials:"
    text: "store the API token safely and never commit it to version control."
  - title: "Environment variables:"
    text: "pass credentials through environment variables."
  - title: "Test first:"
    text: "start with simple requests, such as listing documents, before complex operations."
learn_more:
  - { title: "MCP Server", url: "/docs/mcp/", text: "The DocRouter MCP server and its tools" }
  - { title: "Cursor", url: "/docs/cursor/", text: "The same integration for Cursor" }
  - { title: "GitHub Copilot", url: "/docs/github-copilot/", text: "The same integration for GitHub Copilot" }
  - { title: "REST API", url: "/docs/rest-api/", text: "The API reference" }
---

<div class="docs-compact" markdown="1">

Claude Code works with your DocRouter team through the DocRouter [MCP server](/docs/mcp/): manage documents, schemas and prompts from your terminal-based AI assistant.

## Get started

### Install the MCP server
{: .step data-step="1"}

```bash
npm install -g @docrouter/mcp
```

### Configure Claude Code
{: .step data-step="2"}

Add the server to your Claude Code configuration, with your DocRouter **team API token** (MCP server 2.0.0 or later). The team ID is resolved from the token automatically.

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

### Use DocRouter from Claude Code
{: .step data-step="3"}

Ask, for example:

- "List the last 5 documents uploaded to DocRouter."
- "Create a new schema for invoice extraction."
- "Run the 'Extract Data' prompt on document doc_123."
- "What is the status of my latest upload?"

## What it gives you

{% include icon-list-panel.html items=page.features %}

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
