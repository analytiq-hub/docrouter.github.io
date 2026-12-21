---
layout: docs
title: "DocRouter REST API Reference"
permalink: /docs/rest-api/
description: "Access all DocRouter features via REST API. Upload documents, manage schemas and prompts, retrieve extracted data, and build custom integrations programmatically."
reference:
  - { title: "Swagger UI", url: "https://app.docrouter.ai/fastapi/docs#/", text: "Interactive: try every endpoint and copy working commands" }
  - { title: "ReDoc", url: "https://app.docrouter.ai/fastapi/redoc", text: "Read-only reference, easier to browse" }
  - { title: "OpenAPI schema", url: "https://app.docrouter.ai/fastapi/openapi.json", text: "The OpenAPI specification, for code generation and tools such as Postman" }
resources:
  - { title: "Python SDK", url: "/docs/python-sdk/", text: "Official Python client library" }
  - { title: "TypeScript SDK", url: "/docs/typescript-sdk/", text: "Official TypeScript client library" }
  - { title: "OpenAPI Generator", url: "https://openapi-generator.tech/", text: "Generate clients for Rust, Go, Java and more from the OpenAPI schema" }
---

<div class="docs-compact" markdown="1">

Everything in the DocRouter app is available through the REST API: build custom integrations, automate workflows, and use every feature from code.

## API reference

### Community Edition

The reference for DocRouter Community Edition at app.docrouter.ai:

{% include link-rows.html items=page.reference %}

On your own Community Edition installation, the same pages are under its API URL: `https://<your-host>/fastapi/docs`, `/fastapi/redoc` and `/fastapi/openapi.json`.

### DocRouter Delta

DocRouter Delta serves its reference on your deployment: `https://<your-host>/api/docs` (Swagger UI), `/api/redoc` (ReDoc) and `/api/openapi.json` (OpenAPI schema). The links are also on **Settings → Team → API tokens** in the app.

## Authentication

Authentication works the same way in Community Edition and DocRouter Delta: the API uses bearer tokens, and most integrations use a **team token**.

| Token | Scope | Who creates it, and where |
|---|---|---|
| Team token | APIs under `/v0/teams/{team_id}`, for one team | Any member: **Settings → Team → API tokens** |
| Account token (Community Edition) | APIs under `/v0/account` (users, teams, system settings) | System administrators only: **Settings → User → Account tokens** |
{: .minimal-table}

Send the token in the `Authorization: Bearer …` header. In Community Edition, team tokens start with `doc_team_`.

### Create a team token
{: .step data-step="1"}

1. Click **Settings** at the bottom of the app's left sidebar.
2. Under **Team**, click **API tokens**. The token is for the team selected in the header.
3. Click **Generate team token**.
4. Enter a comment that says what the token is for, and a lifetime in days (leave it empty for no expiration).
5. Click **Generate**, then copy the token: it is shown only once.
{: .substeps data-step="1"}

![The Generate team token dialog on the API tokens page](/assets/images/rest-api-token.webp){: .docs-shot}

## Examples

These examples use Community Edition at app.docrouter.ai. For your own installation, replace the base URL with yours.

### List the teams (account token, system administrators)

```bash
curl -X GET "https://app.docrouter.ai/fastapi/v0/account/teams" \
     -H "Authorization: Bearer YOUR_ACCOUNT_TOKEN" \
     -H "Content-Type: application/json"
```

Response (200 OK, shortened):

```json
{
  "teams": [
    {
      "id": "12345678abcdef123456789a",
      "name": "my-team",
      "members": [
        { "user_id": "12345678abcdef123456789b", "permission_group_ids": ["admin"] },
        { "user_id": "12345678abcdef123456789c", "permission_group_ids": ["operator"] }
      ],
      "type": "business",
      "created_at": "2025-01-15T10:30:00.000000",
      "updated_at": "2025-01-15T14:20:00.000000"
    }
  ],
  "total_count": 1,
  "skip": 0
}
```

### List a team's documents (team token)

```bash
curl -X GET "https://app.docrouter.ai/fastapi/v0/teams/12345678abcdef123456789a/documents" \
     -H "Authorization: Bearer YOUR_TEAM_TOKEN" \
     -H "Content-Type: application/json"
```

Response (200 OK):

```json
{
  "documents": [
    {
      "id": "12345678abcdef123456789d",
      "pdf_id": "12345678abcdef123456789e",
      "document_name": "invoice_2025_001.pdf",
      "upload_date": "2025-01-15T10:30:00.000000Z",
      "uploaded_by": "John Doe",
      "state": "llm_completed",
      "tag_ids": ["12345678abcdef123456789f"],
      "type": "invoice",
      "metadata": {}
    },
    {
      "id": "12345678abcdef123456789g",
      "pdf_id": "12345678abcdef123456789h",
      "document_name": "contract_agreement.pdf",
      "upload_date": "2025-01-14T15:20:00.000000Z",
      "uploaded_by": "Jane Smith",
      "state": "processing",
      "tag_ids": ["12345678abcdef123456789i"],
      "type": "contract",
      "metadata": {}
    }
  ],
  "total_count": 2,
  "skip": 0
}
```

More end-to-end calls (upload with tags, check status, get results) are in the [Quick Start](/docs/quick-start/#automate-with-the-api).

## Interactive documentation

The Swagger UI ([Community Edition](https://app.docrouter.ai/fastapi/docs#/){: target="_blank" rel="noopener noreferrer"}, or `/api/docs` on a DocRouter Delta deployment) lets you test every endpoint and copy working commands.

### Authenticate
{: .step data-step="1"}

Click **Authorize**, enter your API token, and click **Authorize** again.

### Try an endpoint
{: .step data-step="2"}

Browse the endpoints by category, click **Try it out**, fill in the parameters and click **Execute**.

### Copy the command
{: .step data-step="3"}

The response section shows the equivalent **curl** command, ready for your scripts.

## Resources

{% include link-rows.html items=page.resources %}

</div>
