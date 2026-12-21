---
layout: docs
title: "GitHub Copilot Integration"
permalink: /docs/github-copilot/
description: "Connect DocRouter to GitHub Copilot via MCP. Search, read, and manage documents from Copilot Chat or the Copilot coding agent in VS Code."
features:
  - icon: database
    title: "Direct data access:"
    text: "use real extraction results as context when building or debugging code."
  - icon: table
    title: "Schema management:"
    text: "update DocRouter schemas and prompts without leaving the editor."
  - icon: cube
    title: "One MCP server:"
    text: "the same `@docrouter/mcp` server works with Cursor, Claude Code and Copilot."
best_practices:
  - title: "Secure credentials:"
    text: "keep the API token in VS Code secrets or GitHub repository or organization secrets; never commit it."
  - title: "Test in Chat first:"
    text: "list documents or read a schema in Copilot Chat before asking the coding agent to change anything."
  - title: "Same everywhere:"
    text: "the MCP server and token work the same in Cursor, Claude Code and Copilot."
learn_more:
  - { title: "MCP Server", url: "/docs/mcp/", text: "The DocRouter MCP server and its tools" }
  - { title: "Cursor", url: "/docs/cursor/", text: "The same integration for Cursor" }
  - { title: "Claude Code", url: "/docs/claude-code/", text: "The same integration for Claude Code" }
  - { title: "GitHub: extending the coding agent with MCP", url: "https://docs.github.com/en/copilot/how-tos/agents/copilot-coding-agent/extending-copilot-coding-agent-with-mcp", text: "The exact schema and secret naming" }
---

<div class="docs-compact" markdown="1">

Connect GitHub Copilot to DocRouter through the DocRouter [MCP server](/docs/mcp/), and Copilot can search, read and manage your documents and extraction schemas: in **Copilot Chat** (VS Code or GitHub.com) or in the **Copilot coding agent** for a repository.

## Copilot Chat (VS Code)

VS Code 1.99 or later.

### Install the MCP server
{: .step data-step="1"}

```bash
npm install -g @docrouter/mcp
```

### Add it to VS Code
{: .step data-step="2"}

Open **Settings** and search for **MCP**, or add a `.mcp.json` file to your project or user configuration:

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

Replace `your-team-api-token` with your **team API token** (MCP server 2.0.0 or later). The team ID is resolved from it automatically.

### Use DocRouter from Copilot
{: .step data-step="3"}

Ask, for example:

- "List the last 5 documents uploaded to DocRouter."
- "Show me the schema for 'Invoices'."
- "Create a new prompt that uses the 'Receipt' tag."
- "Run the extraction prompt on document doc_123."

## Copilot coding agent (repository)

Repository admins can give the **Copilot coding agent** access to DocRouter while it works in the repository:

1. In the repository, go to **Settings → Code & automation → Copilot → Coding agent**.
2. Under **MCP configuration**, add the DocRouter server in the same `mcpServers` format as above.
3. Store the API token as a repository or organization secret, with the `COPILOT_MCP_` prefix Copilot requires.

See GitHub's guide (below) for the exact schema and secret naming.

## What it gives you

{% include icon-list-panel.html items=page.features %}

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
