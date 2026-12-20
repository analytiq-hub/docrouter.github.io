---
layout: docs
title: "Docker Compose Install"
permalink: /docs/docker-compose-install/
description: "Install DocRouter on a single host with Docker Compose. Quick start script, admin login, and next steps for AWS and LLM configuration."
next_steps:
  - { title: "AWS Configuration", url: "/docs/aws-configuration/", text: "IAM, S3, Textract, SES, Bedrock" }
  - { title: "LLM Configuration", url: "/docs/llm-configuration/", text: "Provider keys and models" }
  - { title: "GCP Configuration", url: "/docs/gcp-configuration/", text: "Vertex AI Gemini" }
  - { title: "Azure Configuration", url: "/docs/azure-configuration/", text: "Microsoft Foundry" }
  - { title: "Open Source", url: "/docs/open-source/", text: "Licensing and source access" }
---

<div class="docs-compact" markdown="1">

{% include edition-note.html topic="install" %}

The fastest way to run DocRouter on a single host. For Kubernetes, see [Kubernetes Install]({{ '/docs/kubernetes-install/' | relative_url }}). For architecture and the full checklist, see [On-Prem Installation]({{ '/docs/on-prem-installation/' | relative_url }}).

## Install
{: .step data-step="1"}

```bash
curl -fsSL https://raw.githubusercontent.com/analytiq-hub/doc-router/main/tools/run-doc-router-docker.sh | bash -s -- up
```

## Configure
{: .step data-step="2"}

1. Open [http://localhost:8080](http://localhost:8080)
2. Log in as `admin` / `admin`
3. Click the **User Icon** (top right) → **Settings** → **Development**
4. Click **AWS Setup** → **Manage**, then follow the instructions to set up your AWS account with an S3 bucket and IAM permissions. Details: [AWS Configuration]({{ '/docs/aws-configuration/' | relative_url }}).
5. Click **LLM Configuration** → **Manage**. Set up the desired LLM key under **Actions** → **Edit Token**. Details: [LLM Configuration]({{ '/docs/llm-configuration/' | relative_url }}).

## Next steps

{% include link-rows.html items=page.next_steps %}

</div>
