---
layout: docs
title: "Knowledge Base Chat"
permalink: /docs/chat-agents/
description: "Build conversational interfaces over your documents with DocRouter Knowledge Base Chat. Ask natural-language questions via the built-in UI or REST API."
features:
  - icon: user
    title: "Natural-language questions:"
    text: "users ask in plain English."
  - icon: database
    title: "Automatic search:"
    text: "the model searches the knowledge base for the relevant passages."
  - icon: document
    title: "Grounded answers:"
    text: "responses are based on your actual documents."
  - icon: refresh
    title: "Streaming:"
    text: "answers appear as they are generated."
best_practices:
  - title: "Markdown documents:"
    text: "format the knowledge base's documents in Markdown for better structure in answers."
  - title: "Test thoroughly:"
    text: "try many questions in the built-in chat and refine the knowledge base."
  - title: "The right model:"
    text: "a fast model for simple questions, a more capable one for complex reasoning."
  - title: "Filters with care:"
    text: "use tag or date filters to narrow the search, and let the model decide when to apply them."
  - title: "Handle streaming:"
    text: "show the response as it streams in your client."
learn_more:
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Create and manage knowledge bases" }
  - { title: "REST API", url: "/docs/rest-api/", text: "API reference for the chat endpoints" }
  - { title: "TypeScript SDK", url: "/docs/typescript-sdk/", text: "TypeScript and JavaScript client library" }
  - { title: "Python SDK", url: "/docs/python-sdk/", text: "Python client library (chat support coming soon)" }
---

<div class="docs-compact" markdown="1">

Knowledge Base Chat answers questions about your documents in a conversation. It combines retrieval-augmented generation (RAG) over a [knowledge base](/docs/knowledge-bases/) with LLM chat, so answers come from your documents.

## Get started

### Create a knowledge base
{: .step data-step="1"}

Add your documents to a knowledge base. Markdown works best for chat.

### Test in the built-in chat
{: .step data-step="2"}

Open the knowledge base and ask questions in its chat to check the answers.

### Integrate through the REST API
{: .step data-step="3"}

Build your own chat interface in your applications, websites or services.

## What it does

{% include icon-list-panel.html items=page.features %}

## The built-in chat

Every knowledge base has a chat: **Knowledge Bases** in the sidebar → open a knowledge base → **Chat** tab. It offers:

- **Model selection** among your configured LLM models
- **Conversation history**, keeping context across messages
- **Streaming responses**
- **Search filters** by tag or upload date
- **Tool call visibility:** see when the model searches the knowledge base, and how many results it finds

Filters are suggestions: the model decides whether to use them when it searches.

## REST API

```
POST /v0/orgs/{organization_id}/knowledge-bases/{kb_id}/chat
```

### Request

```json
{
  "model": "gpt-4o-mini",
  "messages": [
    {
      "role": "user",
      "content": "What is the return policy?"
    }
  ],
  "stream": true,
  "temperature": 0.7,
  "max_tokens": 1000,
  "metadata_filter": {
    "tag_ids": ["tag_id_1", "tag_id_2"]
  },
  "upload_date_from": "2024-01-01",
  "upload_date_to": "2024-12-31"
}
```

| Parameter | Required | Description |
|---|---|---|
| `model` | Yes | The LLM model, for example `gpt-4o-mini` |
| `messages` | Yes | The conversation: each message has a `role` (`user` or `assistant`) and `content` |
| `stream` | Yes | Must be `true` |
| `temperature` | No | Randomness, 0.0 to 2.0 (default 0.7) |
| `max_tokens` | No | Maximum tokens in the response |
| `metadata_filter` | No | Filter by document metadata, for example `tag_ids` |
| `upload_date_from` | No | Only documents uploaded after this date (ISO format) |
| `upload_date_to` | No | Only documents uploaded before this date (ISO format) |
{: .minimal-table}

### Streaming response

| Event | Shape |
|---|---|
| Text | `{"chunk": "text content", "done": false}` |
| Tool call | `{"type": "tool_call", "tool_name": "kb_search", "arguments": {...}, "iteration": 1}` |
| Tool result | `{"type": "tool_result", "tool_name": "kb_search", "results_count": 5, "iteration": 1}` |
| Done | `{"done": true}` |
| Error | `{"error": "error message", "done": true}` |
{: .minimal-table}

### TypeScript SDK

```typescript
import { DocRouterOrgApi } from '@docrouter/sdk';

const api = new DocRouterOrgApi(organizationId);

const request = {
  model: 'gpt-4o-mini',
  messages: [
    { role: 'user', content: 'What is the return policy?' }
  ],
  stream: true,
  temperature: 0.7
};

await api.runKBChatStream(
  kbId,
  request,
  (chunk) => {
    if ('chunk' in chunk) {
      process.stdout.write(chunk.chunk);
    } else if (chunk.type === 'tool_call') {
      console.log(`\n[Searching: ${chunk.tool_name}]`);
    } else if (chunk.done) {
      console.log('\n[Complete]');
    }
  }
);
```

### cURL

```bash
curl -X POST \
  "https://app.docrouter.ai/fastapi/v0/orgs/{organization_id}/knowledge-bases/{kb_id}/chat" \
  -H "Authorization: Bearer your_org_api_token" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "What is the return policy?"}
    ],
    "stream": true
  }'
```

## How it works

1. **Question:** the chat receives the user's question.
2. **Search:** the model searches the knowledge base for relevant chunks.
3. **Context:** the matching chunks are assembled into context.
4. **Answer:** the LLM answers from that context.
5. **Streaming:** the answer streams back to the user.

The model can search several times to gather enough information before it answers.

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
