---
layout: docs
title: "On-Prem Installation"
permalink: /docs/on-prem-installation/
description: "Deploy DocRouter on customer-owned infrastructure with Docker Compose or Kubernetes. Configure AWS, GCP, Azure, and LLM providers."
guides:
  - { title: "AWS Marketplace", url: "/docs/aws-marketplace/", text: "Community Edition and Delta: AWS CloudFormation in your AWS account" }
  - { title: "Docker Compose Install", url: "/docs/docker-compose-install/", text: "Single-host quick start" }
  - { title: "Kubernetes Install", url: "/docs/kubernetes-install/", text: "Helm chart for production clusters" }
  - { title: "LLM Configuration", url: "/docs/llm-configuration/", text: "Provider API keys and model selection" }
  - { title: "AWS Configuration", url: "/docs/aws-configuration/", text: "S3, Textract, SES, Bedrock, IAM" }
  - { title: "GCP Configuration", url: "/docs/gcp-configuration/", text: "Vertex AI Gemini and Mistral Vertex OCR" }
  - { title: "Azure Configuration", url: "/docs/azure-configuration/", text: "Microsoft Foundry service principal" }
---

<div class="docs-compact" markdown="1">

{% include edition-note.html topic="install" %}

Deploy DocRouter on your servers (Docker Compose or Kubernetes) while connecting to managed cloud APIs for OCR, storage, email, and LLM inference.

**Running on AWS?** Install {% include aws-marketplace-chip.html product="ce" %} or {% include aws-marketplace-chip.html product="delta" %} from AWS Marketplace instead: an AWS CloudFormation stack in your own AWS account, billed through AWS. See [AWS Marketplace]({{ '/docs/aws-marketplace/' | relative_url }}).

## Guides

{% include link-rows.html items=page.guides %}

For licensing and source access, see [Open Source]({{ '/docs/open-source/' | relative_url }}).

## Overview

DocRouter is a multi-service application that runs on your servers but calls out to managed cloud APIs for document OCR, object storage, email, and LLM inference.

<div data-excalidraw="/assets/excalidraw/on_prem_installation_architecture.excalidraw" class="excalidraw-container">
  <div class="loading-placeholder">Loading diagram...</div>
</div>

<p class="not-prose -mt-4 mb-1 text-xs text-slate-500 text-center"><span class="font-medium text-slate-600">Figure 1:</span> On-prem installation architecture: customer infrastructure, AWS account, and optional third-party LLM APIs.</p>
<p class="not-prose mb-8 text-xs text-center"><a href="/excalidraw-edit?file=/assets/excalidraw/on_prem_installation_architecture.excalidraw" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Edit in Excalidraw</a></p>

### Typical on-prem stack

| Component            | Where it runs                  | Notes                                              |
| -------------------- | ------------------------------ | -------------------------------------------------- |
| Frontend (Vite SPA)  | Docker Compose / K8s           | Static app, served behind nginx                    |
| Backend (FastAPI)    | Docker Compose / K8s           | Port 8000, under `/fastapi`                        |
| nginx                | Docker Compose / K8s ingress   | Port 3000 (Compose): TLS, `/fastapi` → backend     |
| Workers              | Docker Compose / K8s           | OCR, LLMs, and flows (queue-based processing)      |
| MongoDB              | Embedded, Atlas, or DocumentDB | App state, encrypted credentials, login passwords  |
| AWS                  | Customer AWS account           | S3, Textract, SES (optional), Bedrock (optional)   |
| Third-party LLM APIs | Vendor SaaS (optional)         | OpenAI, Anthropic, Vertex AI & Gemini, Azure, etc. |
{: .minimal-table}

Credentials are stored encrypted in MongoDB (`cloud_config` for deployment-wide AWS/GCP/Azure; `llm_providers` for per-provider API keys; user login passwords). On first startup, values from `.env` are seeded into the database when admin bootstrap completes.

## End-to-end checklist

### Application platform

- Provision server or containers ([Docker Compose]({{ '/docs/docker-compose-install/' | relative_url }}) or [Kubernetes]({{ '/docs/kubernetes-install/' | relative_url }}))
- Install MongoDB and set `MONGODB_URI`
- Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `APP_SECRET`, `PUBLIC_URL`
- Deploy frontend, backend, worker, and reverse proxy (nginx)
- Confirm migrations ran and admin can log in

### AWS

- Follow [AWS Configuration]({{ '/docs/aws-configuration/' | relative_url }}): S3 bucket, IAM user/role, optional SES and Bedrock
- Put `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET_NAME` in `.env` or AWS setup UI

### LLM

- Add API keys via `.env` or **LLM Manager** — see [LLM Configuration]({{ '/docs/llm-configuration/' | relative_url }})
- (Optional) Enable Bedrock after AWS + model access
- (Optional) Complete [GCP]({{ '/docs/gcp-configuration/' | relative_url }}) Vertex setup
- (Optional) Complete [Azure]({{ '/docs/azure-configuration/' | relative_url }}) Foundry setup

### Validation

- Upload a PDF; confirm Textract OCR completes
- Run a prompt against your chosen model
- (Optional) Send a test email if using SES
- (Optional) Test Bedrock, Vertex, or Foundry from LLM Manager

## Credential storage reference

| Credential            | Storage                           | Admin UI                            |
| --------------------- | --------------------------------- | ----------------------------------- |
| AWS keys + bucket     | `cloud_config` `type: "aws"`      | Account → Development → AWS setup   |
| GCP service account   | `cloud_config` `type: "gcp"`      | Account → Development → GCP setup   |
| Azure Foundry SP      | `cloud_config` `type: "azure"`    | Account → Development → Azure setup |
| OpenAI, Mistral, etc. | `llm_providers.token` (encrypted) | Account → Development → LLM Manager |
{: .minimal-table}


</div>
<style>
.excalidraw-container {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  background: white;
  display: block;
  margin: 2rem 0;
  min-height: 400px;
}
.excalidraw-container svg {
  width: 100%;
  height: auto;
  display: block;
  margin: 0;
}
.loading-placeholder {
  padding: 2rem;
  text-align: center;
  color: #666;
}
</style>
<script type="module" src="/assets/js/excalidraw/render-excalidraw.js"></script>
