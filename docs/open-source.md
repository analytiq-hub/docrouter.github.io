---
layout: docs
title: "DocRouter Open Source"
permalink: /docs/open-source/
description: "Deploy DocRouter on your own infrastructure with full source code access. Self-hosted, Docker and Kubernetes ready, with enterprise security and no vendor lock-in."
benefits:
  - icon: document
    title: "Full source code:"
    text: "the whole product, under the Apache 2.0 license."
  - icon: server
    title: "Your infrastructure:"
    text: "deploy on your own servers or cloud, and keep full control of your data."
  - icon: refresh
    title: "Customizable:"
    text: "change the processing pipeline to fit your documents and systems."
  - icon: cube
    title: "Flows included:"
    text: "[DocRouter Flows](/docs/flows/), the visual automation layer with document-native nodes and connector triggers, is part of the open-source tree."
  - icon: tag
    title: "Commercial use:"
    text: "embed, modify and redistribute it in commercial or internal products, with no separate workflow license."
self_host:
  - { title: "On-Prem Installation", url: "/docs/on-prem-installation/", text: "Architecture, install options and an end-to-end checklist" }
  - { title: "Docker Compose Install", url: "/docs/docker-compose-install/", text: "Single-host install" }
  - { title: "Kubernetes Install", url: "/docs/kubernetes-install/", text: "Helm chart for production clusters" }
  - { title: "Community Edition in AWS Marketplace", url: "/docs/aws-marketplace-community-edition/", text: "The same software, launched in your AWS account" }
links:
  - { title: "Source code", url: "https://github.com/analytiq-hub/doc-router", text: "analytiq-hub/doc-router on GitHub" }
  - { title: "DocRouter On-Premises", url: "/products/on-prem/", text: "Licensed plans with support, maintenance and upgrades" }
  - { title: "Flows blog post", url: "/ai/engineering/docrouter-flows-visual-workflow-automation-for-intelligent-document-processing/", text: "Visual workflow automation for intelligent document processing" }
---

<div class="docs-compact" markdown="1">

**DocRouter Community Edition** is open source, under the Apache 2.0 license: self-hosted document processing with full access to the source code. It is the same software that runs DocRouter SaaS.

## Why open source

{% include icon-list-panel.html items=page.benefits %}

## Self-host DocRouter

Install DocRouter on your own servers with Docker Compose or Kubernetes, then connect AWS, GCP, Azure and your LLM providers.

{% include link-rows.html items=page.self_host %}

## Source and support

Community Edition is free to self-install, without support. Licensed [on-premises plans](/products/on-prem/) add support, maintenance and upgrades, for Community Edition or the proprietary DocRouter Delta.

{% include link-rows.html items=page.links %}

</div>
