---
layout: docs
title: "Platform"
permalink: /docs/platform/
description: "Hosted DocRouter (SaaS) needs no cloud or LLM configuration from you. Self-hosted DocRouter can use optional cloud accounts and LLM keys; Textract and Bedrock need AWS, Vertex AI needs GCP, Microsoft Foundry needs Azure, and Mistral OCR needs Mistral."
hosting:
  - title: "DocRouter SaaS:"
    text: "the cloud accounts and LLM keys are provided for you. Every OCR mode and LLM provider below is enabled."
  - title: "Self-hosted:"
    text: "you supply the cloud accounts and LLM keys, and configure only the services you use."
---

<div class="docs-compact" markdown="1">

The clouds, LLM providers and OCR engines DocRouter Community Edition can use, and what each one needs when you host DocRouter yourself.

{% include icon-list-panel.html items=page.hosting icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}

## Supported clouds

Each cloud is configured under **Settings → System** (**AWS**, **GCP**, **Azure**), by a system administrator. Configure only the clouds whose services you use.

| Cloud | Services | Configuration |
|---|---|---|
| AWS | Amazon S3 (document storage), Amazon Textract (OCR), Amazon Bedrock (LLMs, and embeddings: Amazon Titan Text Embeddings V2, the knowledge base default, and Cohere Embed v4) | An IAM user's access key ID and secret access key, and the S3 bucket name |
| GCP | Vertex AI (Gemini) | A Google Cloud service account JSON key |
| Azure | Azure OpenAI and Microsoft Foundry (Azure AI) LLMs | A Microsoft Entra service principal (tenant ID, client ID, client secret) and the Foundry service API base URL |
{: .minimal-table}

## Deployment

Self-hosted DocRouter installs with a **Kubernetes Helm chart** or **Docker Compose**: see [Docker Compose Install](/docs/docker-compose-install/), [Kubernetes Install](/docs/kubernetes-install/) and [Deploying Doc Router on Kubernetes]({% post_url 2026-03-07-deploying-doc-router-on-kubernetes %}). The [On-Prem Installation](/docs/on-prem-installation/) guides cover the AWS, GCP, Azure and LLM setup. To run DocRouter in your AWS account from AWS Marketplace instead, see [AWS Marketplace](/docs/aws-marketplace/).

## Supported LLM providers

The open-source product has first-class entries for these providers:

| Provider | Needs |
|---|---|
| Anthropic (Claude) | An Anthropic API key |
| OpenAI (chat and embedding models) | An OpenAI API key |
| Gemini (Google AI Studio) | A Gemini API key |
| Google Vertex AI | GCP |
| Amazon Bedrock | AWS |
| Azure OpenAI | Azure OpenAI credentials |
| Microsoft Foundry | Azure |
| Mistral | A Mistral API key |
| Groq | A Groq API key |
| OpenRouter | An OpenRouter API key |
| xAI | An xAI API key |
{: .minimal-table}

The default model lists change between releases. The authoritative catalog is `get_llm_providers()` in the [DocRouter source](https://github.com/analytiq-hub/doc-router/blob/main/packages/python/analytiq_data/llm/providers.py){: target="_blank" rel="noopener noreferrer"} (`packages/python/analytiq_data/llm/providers.py`).

## Supported OCR modes

Team admins choose **one OCR mode** per team, under **Settings → Team → OCR**. The pipeline runs that engine on the document's PDF and stores a normalized OCR result for extraction and search downstream. DocRouter SaaS enables every mode; when you host DocRouter yourself, each mode needs:

| Mode | What it does |
|---|---|
| `textract` | **Amazon Textract** `AnalyzeDocument`, with configurable feature types (for example `LAYOUT`, `TABLES`, `FORMS`, `SIGNATURES`). Needs AWS. |
| `mistral` | **Mistral OCR** through the Mistral API (model `mistral-ocr-latest`). Returns Mistral OCR JSON. Needs the Mistral provider. |
| `mistral-vertex` | **Mistral OCR** through GCP (model `mistral-ocr-2505`). Returns Mistral OCR JSON. Needs GCP. |
| `llm` | **Vision LLM OCR**: a LiteLLM provider and model produce per-page Markdown. Gemini models perform best. |
| `pymupdf` | **PyMuPDF**: the text embedded in the PDF only, no cloud OCR. Needs nothing. |
{: .minimal-table}

</div>
