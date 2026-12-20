---
layout: docs
title: "Webhooks"
permalink: /docs/webhooks/
description: "Get real-time notifications when DocRouter processes documents. Configure HTTPS webhook endpoints and subscribe to completion, error, and status change events."
features:
  - icon: clock
    title: "Real-time notifications:"
    text: "know as soon as a document is processed, without polling."
  - icon: refresh
    title: "Event-driven workflows:"
    text: "trigger actions in your systems automatically."
  - icon: check
    title: "Reliable delivery:"
    text: "automatic retries with exponential backoff."
  - icon: lock
    title: "Secure:"
    text: "HMAC signatures authenticate every request."
integrations:
  - icon: link
    title: "n8n:"
    text: "create a Webhook node, copy its URL into the DocRouter webhook settings, and select `llm.completed` to receive the extracted data. Then send the JSON on to your ERP, CRM or database. [n8n guide](/docs/n8n/)"
  - icon: server
    title: "Temporal:"
    text: "for long-running workflows, wait for the `llm.completed` webhook with a Temporal signal, then continue with validation, human review or downstream steps. [Temporal guide](/docs/temporal/)"
best_practices:
  - title: "Use HTTPS"
    text: "endpoints only."
  - title: "Verify signatures:"
    text: "always check the HMAC signature."
  - title: "Check timestamps:"
    text: "reject requests older than 5 minutes, to prevent replays."
  - title: "Prevent duplicates:"
    text: "use `event_id` so you process each event once."
  - title: "Respond quickly:"
    text: "return an HTTP 2xx within 10 seconds, and do slow work afterwards."
learn_more:
  - { title: "REST API", url: "/docs/rest-api/", text: "API reference for the webhook endpoints" }
  - { title: "Interactive API docs", url: "https://app.docrouter.ai/fastapi/docs", text: "Try the webhook endpoints" }
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Inbound webhook triggers that start a flow" }
---

<div class="docs-compact" markdown="1">

{% include edition-note.html %}

Webhooks notify your application when something happens in DocRouter: a document is uploaded, an extraction completes, or processing fails. Your system reacts right away, without polling.

This page covers **product webhooks**: outbound notifications configured under **Settings → Organization → Webhooks**. They are different from the **webhook triggers** in [DocRouter Flows](/docs/flows/), which start a flow when an external system calls an inbound URL.

## Get started

### Create an endpoint
{: .step data-step="1"}

An HTTPS endpoint that accepts POST requests with JSON payloads.

### Configure it in DocRouter
{: .step data-step="2"}

**Settings → Organization → Webhooks**: enable webhooks, enter your URL, and select the events.

### Test it
{: .step data-step="3"}

Click **Test webhook** to check that your endpoint receives events.

## What webhooks give you

{% include icon-list-panel.html items=page.features %}

## Event types

| Event | Sent when |
|---|---|
| `document.uploaded` | A document is uploaded and ready for processing |
| `llm.completed` | LLM extraction finished |
| `llm.error` | LLM extraction failed |
| `document.error` | Document processing failed |
| `webhook.test` | You test the webhook configuration |
{: .minimal-table}

## Payload

Every webhook sends a JSON payload:

```json
{
  "event_id": "unique-event-id",
  "event_type": "document.uploaded",
  "timestamp": 1640995200,
  "organization_id": "your-org-id",
  "document": {
    "document_id": "doc-123",
    "document_name": "invoice.pdf",
    "tag_ids": ["tag1", "tag2"],
    "metadata": {}
  }
}
```

Each request also carries `X-DocRouter-Event`, `X-DocRouter-Event-Id` and `X-DocRouter-Timestamp` headers.

## Authentication

### HMAC signature (recommended)

DocRouter signs each request and sends the signature in the `X-DocRouter-Signature` header. To verify it in Node.js:

```javascript
const crypto = require('crypto');

function verifySignature(secret, timestamp, body, signature) {
  const message = `${timestamp}.${body}`;
  const expected = crypto.createHmac('sha256', secret).update(message).digest('hex');
  return `sha256=${expected}` === signature;
}
```

### Header authentication

Alternatively, DocRouter sends a static header value, which works with n8n, Zapier and similar tools.

## Delivery and retries

| Rule | Value |
|---|---|
| Timeout | Your endpoint must respond within 10 seconds |
| Success | Any HTTP 2xx status |
| Retries | Up to 10 attempts, with exponential backoff |
| Monitoring | Every delivery is listed in the webhook settings |
| Manual retry | Click **Retry** on a failed delivery |
{: .minimal-table}

## Integrations

{% include icon-list-panel.html items=page.integrations span_last=false %}

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
