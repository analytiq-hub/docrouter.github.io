---
layout: docs
title: "DocRouter TypeScript SDK Reference"
permalink: /docs/typescript-sdk/
description: "Use the DocRouter TypeScript SDK for type-safe document processing in Node.js or the browser. Full API coverage with built-in error handling and streaming support."
links:
  - { title: "Source code", url: "https://github.com/analytiq-hub/doc-router/tree/main/packages/typescript/sdk", text: "The SDK, its README and examples in the open-source doc-router repository" }
  - { title: "npm package", url: "https://www.npmjs.com/package/@docrouter/sdk", text: "@docrouter/sdk" }
features:
  - icon: check
    title: "Type safety:"
    text: "type definitions for every API operation, with full IDE autocomplete."
  - icon: refresh
    title: "Error handling:"
    text: "built-in retries and authentication callbacks."
  - icon: clock
    title: "Streaming:"
    text: "real-time LLM output with `runLLMChatStream()`, for interactive chat."
  - icon: globe
    title: "Browser and Node.js:"
    text: "the same client on the server and in the browser."
modules:
  - { area: "Documents", ops: "Upload, list with filters, get details and content, update metadata, delete" }
  - { area: "OCR", ops: "Blocks with positions, text for a document or a page, OCR metadata" }
  - { area: "LLM", ops: "Run extraction, chat with streaming, get, update and verify results, list models" }
  - { area: "Schemas", ops: "Create, list, get, update, validate data" }
  - { area: "Prompts", ops: "Create, list, get, update, delete" }
  - { area: "Tags", ops: "Create, list, update, delete" }
  - { area: "Forms", ops: "Create, list, get, submit data, update, delete" }
  - { area: "Cases", ops: "Create, list, get, update, delete, assign and remove documents, run a prompt across a case" }
  - { area: "Knowledge bases", ops: "Create, list, get, update, delete; search and chat (with streaming) over a knowledge base or a scope; prepare a scope; list its documents; a document's passages" }
  - { area: "Teams (account client)", ops: "Teams, tokens, users, subscription and billing" }
---

<div class="docs-compact" markdown="1">

{% include edition-note.html %}

The DocRouter TypeScript SDK gives type-safe access to the DocRouter API, from Node.js or the browser: documents, OCR, LLM extraction, schemas, prompts, tags, forms, cases, knowledge bases and team management. This page describes version 3.0.0, which renamed organizations to teams (see [Migrating from organizations](/docs/rest-api/#migrating-from-organizations)).

{% include link-rows.html items=page.links %}

## What it gives you

{% include icon-list-panel.html items=page.features %}

## Install

You need Node.js 16 or later, TypeScript 4.9 or later (recommended), and a DocRouter API token.

```bash
npm install @docrouter/sdk
```

Recommended `tsconfig.json` settings:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## Authentication

The `baseURL` is `https://app.docrouter.ai/fastapi` for DocRouter SaaS, or your own deployment's `/fastapi` URL. Tokens are described under [REST API authentication](/docs/rest-api/#authentication).

| Client | Token | Use for |
|---|---|---|
| `DocRouterAccount` | Account token | Account-level operations, server to server |
| `DocRouterTeam` | Team token | Operations within one team |
| `DocRouterTeam` | JWT | Browser applications |
{: .minimal-table}

```typescript
import { DocRouterAccount, DocRouterTeam } from '@docrouter/sdk';

const account = new DocRouterAccount({
  baseURL: 'https://app.docrouter.ai/fastapi',
  accountToken: 'your-account-token'
});

const team = new DocRouterTeam({
  baseURL: 'https://app.docrouter.ai/fastapi',
  teamToken: 'your-team-token',   // or a JWT in the browser
  teamId: 'your-team-id'
});
```

## Modules

| Area | Operations |
|---|---|
{% for m in page.modules %}| {{ m.area }} | {{ m.ops }} |
{% endfor %}{: .minimal-table}

## Examples

### Upload, OCR and extract

Document content is base64 (a plain string or a `data:` URL).

```typescript
const upload = await team.uploadDocuments({
  documents: [{ name: 'invoice.pdf', content: pdfBase64, tag_ids: ['invoice-tag-id'] }]
});

const documentId = upload.documents[0].id;

const text = await team.getOCRText({ documentId });

const result = await team.runLLM({ documentId, promptRevId: 'prompt-rev-id' });
```

### Streaming LLM chat

```typescript
await account.runLLMChatStream(
  {
    messages: [{ role: 'user', content: 'Analyze this document' }],
    model: 'gpt-4o-mini'
  },
  (chunk) => console.log('Received:', chunk),
  (error) => console.error('Error:', error)
);
```

### Browser file upload

```typescript
const file = (document.getElementById('fileInput') as HTMLInputElement).files![0];

const dataUrl = await new Promise<string>((resolve) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result as string);
  reader.readAsDataURL(file);
});

await team.uploadDocuments({ documents: [{ name: file.name, content: dataUrl }] });
```

</div>
