---
layout: docs
title: "DocRouter Documentation"
permalink: /docs/
description: "DocRouter documentation: set up tags, prompts and schemas, use the REST API and SDKs, connect workflow tools and AI assistants, and install DocRouter in AWS Marketplace or on your own infrastructure."
getting_started:
  - { title: "How It Works", url: "/docs/how-it-works/", text: "The pipeline and the main ideas" }
  - { title: "Quick Start", url: "/docs/quick-start/", text: "Tag, prompt, upload in minutes" }
  - { title: "Video Tutorials", url: "/docs/video-tutorials/", text: "Five videos on configuring DocRouter" }
core:
  - { title: "Tags", url: "/docs/tags/", text: "Route documents to the right prompts" }
  - { title: "Prompts", url: "/docs/prompts/", text: "Instructions for data extraction" }
  - { title: "Schemas", url: "/docs/schemas/", text: "Structured output and validation" }
  - { title: "Configuration Agent", url: "/docs/configuration-agent/", text: "An agent that sets up and tests extraction for you" }
  - { title: "DocRouter Flows", url: "/docs/flows/", text: "Visual pipelines built into DocRouter" }
  - { title: "Knowledge Bases", url: "/docs/knowledge-bases/", text: "Search and chat over a saved scope of documents" }
  - { title: "Knowledge Base Chat", url: "/docs/chat-agents/", text: "Chat with your documents" }
apis:
  - { title: "REST API", url: "/docs/rest-api/", text: "Every feature over HTTP" }
  - { title: "Webhooks", url: "/docs/webhooks/", text: "Notifications when documents are processed" }
  - { title: "Python SDK", url: "/docs/python-sdk/", text: "Client library for Python" }
  - { title: "TypeScript SDK", url: "/docs/typescript-sdk/", text: "Client library for Node.js and the browser" }
integrations:
  - { title: "Workflow Platforms", url: "/docs/workflow-platforms/", text: "n8n, Power Automate, Temporal and more" }
  - { title: "MCP Server", url: "/docs/mcp/", text: "Claude Code, Cursor, GitHub Copilot" }
  - { title: "All integrations", url: "/docs/integrations/", text: "Workflow tools, AI assistants, developer tools" }
marketplace:
  - { title: "Overview", url: "/docs/aws-marketplace/", text: "The two products, compared" }
  - { title: "Community Edition", url: "/docs/aws-marketplace-community-edition/", text: "One instance holds the data" }
  - { title: "DocRouter Delta", url: "/docs/aws-marketplace-delta/", text: "Aurora, RDS or your PostgreSQL" }
  - { title: "Private Offers", url: "/docs/aws-marketplace-private-offers/", text: "Custom terms for your AWS account" }
onprem:
  - { title: "On-Prem Installation", url: "/docs/on-prem-installation/", text: "Architecture and checklist" }
  - { title: "Docker Compose", url: "/docs/docker-compose-install/", text: "Single-host install" }
  - { title: "Kubernetes", url: "/docs/kubernetes-install/", text: "Helm chart for production clusters" }
  - { title: "Cloud and LLM setup", url: "/docs/llm-configuration/", text: "LLM, AWS, GCP and Azure configuration" }
reference:
  - { title: "Platform", url: "/docs/platform/", text: "Clouds, LLM providers and OCR modes" }
  - { title: "Architecture", url: "/docs/architecture/", text: "How DocRouter is built" }
  - { title: "Open Source", url: "/docs/open-source/", text: "License and source code" }
---

<div class="docs-compact" markdown="1">

Everything you need to set up tags, prompts and schemas, automate with the API and integrations, and install DocRouter, hosted or on your own infrastructure.

<div class="docs-columns grid md:grid-cols-2 gap-x-10" markdown="1">
<div markdown="1">

## Getting started

{% include link-rows.html items=page.getting_started %}

</div>
<div markdown="1">

## AWS Marketplace

{% include link-rows.html items=page.marketplace %}

</div>
</div>

<div class="docs-columns grid md:grid-cols-2 gap-x-10" markdown="1">
<div markdown="1">

## Core concepts

{% include link-rows.html items=page.core %}

</div>
<div markdown="1">

## On-premises installation

{% include link-rows.html items=page.onprem %}

</div>
</div>

<div class="docs-columns grid md:grid-cols-2 gap-x-10" markdown="1">
<div markdown="1">

## APIs and SDKs

{% include link-rows.html items=page.apis %}

</div>
<div markdown="1">

## Reference

{% include link-rows.html items=page.reference %}

</div>
</div>

<div class="docs-columns grid md:grid-cols-2 gap-x-10" markdown="1">
<div markdown="1">

## Integrations

{% include link-rows.html items=page.integrations %}

</div>
<div markdown="1"></div>
</div>

<p class="not-prose mt-8 text-sm text-slate-600">Need help? <a href="{{ '/support/' | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">Support</a> · <a href="{{ '/contact/' | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">Contact us</a> · <a href="https://app.docrouter.ai" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-medium text-blue-600 hover:text-blue-800 no-underline">Open the DocRouter app {% include icons/external.svg class="w-3.5 h-3.5" %}</a></p>

</div>
