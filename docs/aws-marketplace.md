---
layout: docs
title: "AWS Marketplace"
permalink: /docs/aws-marketplace/
description: "Run DocRouter in your own AWS account from AWS Marketplace: DocRouter Community Edition and DocRouter Delta, billed through your AWS account."
choose:
  - title: "Community Edition:"
    text: "a self-contained deployment on one instance, for an evaluation, a team or a department."
  - title: "Delta:"
    text: "a managed database with RDS backups and scaling, documents in S3, cases, row-level security between teams, sign-in through your identity provider (OpenID Connect), and upgrades by stack update."
pricing:
  - icon: card
    title: "Billed through your AWS account:"
    text: "an hourly software fee per instance type, or a 12-month contract, plus the AWS resources you run (EC2, and for Delta the database)."
  - icon: clock
    title: "14-day free trial:"
    text: "of the software fee. AWS resources are billed during the trial."
  - icon: tag
    title: "Prices:"
    text: "on each AWS Marketplace listing. For a custom price, term or payment schedule, see [Private Offers](/docs/aws-marketplace-private-offers/)."
---

<div class="docs-compact" markdown="1">

DocRouter is available in AWS Marketplace as two products. Both run on Amazon Elastic Compute Cloud (Amazon EC2) in your own AWS account and Region: your documents and extracted data stay in your environment, and the software fee appears on your AWS bill.

<div class="not-prose grid sm:grid-cols-2 gap-4 my-6">
  {% include aws-marketplace-card.html product="ce" %}
  {% include aws-marketplace-card.html product="delta" %}
</div>

<p class="not-prose flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
  <span>Guides:</span>
  <a href="{{ '/docs/aws-marketplace-community-edition/' | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">Community Edition →</a>
  <a href="{{ '/docs/aws-marketplace-delta/' | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">DocRouter Delta →</a>
  <a href="{{ '/docs/aws-marketplace-private-offers/' | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">Private offers →</a>
</p>

## Which product?

<div class="not-prose my-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="hidden sm:block"></span>
    <span class="font-semibold text-[#1a2b4c]">Community Edition</span>
    <span class="font-semibold text-[#1a2b4c]">Delta</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">Delivery</span>
    <span class="text-slate-600">AWS CloudFormation: an Amazon Virtual Private Cloud (Amazon VPC) or yours, an Amazon Simple Storage Service (Amazon S3) bucket, an AWS Identity and Access Management (IAM) role and the instance</span>
    <span class="text-slate-600">AWS CloudFormation: the same, plus a new database or a connection to yours</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">Where data lives</span>
    <span class="text-slate-600">On the instance's encrypted disk: the database and documents</span>
    <span class="text-slate-600">Documents in Amazon S3, everything else in PostgreSQL; the instance holds no data</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">Database</span>
    <span class="text-slate-600">MongoDB on the instance</span>
    <span class="text-slate-600">PostgreSQL 18 in Amazon Aurora Serverless v2 or Amazon Relational Database Service (Amazon RDS), or your existing Aurora or Amazon RDS for PostgreSQL</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">OCR and LLMs</span>
    <span class="text-slate-600">Amazon Textract and Amazon Bedrock through the instance's IAM role; other LLM providers with your own API keys</span>
    <span class="text-slate-600">Amazon Textract and Amazon Bedrock through the instance's IAM role; other LLM providers with your own API keys</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">Upgrades</span>
    <span class="text-slate-600">On the instance: <code class="font-mono text-[12px] text-slate-700 bg-slate-100 rounded px-1">sudo docrouter-upgrade vX.Y.Z</code></span>
    <span class="text-slate-600">Update the stack with the new AMI; the instance is replaced, the data stays</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">Backups</span>
    <span class="text-slate-600"><code class="font-mono text-[12px] text-slate-700 bg-slate-100 rounded px-1">sudo docrouter-backup</code> over SSH; daily backups kept on the instance</span>
    <span class="text-slate-600">Amazon RDS automated backups and snapshots</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">Instance types</span>
    <span class="text-slate-600">t3.xlarge (evaluation), m6i.xlarge (recommended), m6i.2xlarge, m7i.xlarge, m7i.2xlarge</span>
    <span class="text-slate-600">m6i.large (minimum), m6i.xlarge (recommended), m6i.2xlarge, m7i.xlarge, m7i.2xlarge</span>
  </div>
  <div class="grid grid-cols-2 sm:grid-cols-[9rem_1fr_1fr] gap-x-6 gap-y-1 py-3">
    <span class="col-span-2 sm:col-span-1 font-medium text-[#1a2b4c]">Source</span>
    <span class="text-slate-600">Open source (<a href="https://github.com/analytiq-hub/doc-router" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 no-underline">Apache 2.0</a>)</span>
    <span class="text-slate-600">Proprietary</span>
  </div>
</div>

{% include icon-list-panel.html items=page.choose icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}

## Pricing and free trial

{% include icon-list-panel.html items=page.pricing %}

<p class="not-prose -mt-3 mb-6 text-xs text-slate-500">Amazon Textract, Amazon Bedrock and the other AWS services DocRouter calls are billed by AWS at AWS’s prices. LLM providers outside AWS bill you directly.</p>

## AWS Regions

Both products run in the four US Regions, Canada (Central), and the main Regions in Europe and Asia Pacific. Each listing shows its current Regions in the Pricing tab, under "AWS Region of your deployment".

<div class="not-prose my-6 divide-y divide-slate-200 border-y border-slate-200">
  <a href="https://aws.amazon.com/marketplace/pp/prodview-atvmg2emhy25w" target="_blank" rel="noopener noreferrer" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">DocRouter Community Edition</span>
    <span class="text-xs text-slate-500">Regions: the listing’s Pricing tab</span>
    <span class="ml-auto flex items-center gap-1 text-xs text-slate-400"><span class="hidden sm:inline">aws.amazon.com</span>{% include icons/external.svg class="w-3.5 h-3.5" %}</span>
  </a>
  <a href="https://aws.amazon.com/marketplace/pp/prodview-ztcfsggkl64mc" target="_blank" rel="noopener noreferrer" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">DocRouter Delta</span>
    <span class="text-xs text-slate-500">Regions: the listing’s Pricing tab</span>
    <span class="ml-auto flex items-center gap-1 text-xs text-slate-400"><span class="hidden sm:inline">aws.amazon.com</span>{% include icons/external.svg class="w-3.5 h-3.5" %}</span>
  </a>
</div>

<p class="not-prose -mt-3 mb-6 text-xs text-slate-500">Amazon Bedrock models differ by Region. After installing, Check AWS setup (System &gt; AWS) shows which models your account can call.</p>

## Support

[Contact us]({{ '/contact/' | relative_url }}) with your AWS account ID, the product and the version.

## Related

<div class="not-prose my-6 divide-y divide-slate-200 border-y border-slate-200">
  <a href="{{ '/docs/aws-configuration/' | relative_url }}" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">AWS Configuration</span>
    <span class="text-xs text-slate-500">Amazon Bedrock model access and Amazon SES setup</span>
    <span class="ml-auto text-sm text-slate-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">→</span>
  </a>
  <a href="{{ '/docs/llm-configuration/' | relative_url }}" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">LLM Configuration</span>
    <span class="text-xs text-slate-500">LLM providers and API keys</span>
    <span class="ml-auto text-sm text-slate-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">→</span>
  </a>
  <a href="{{ '/docs/on-prem-installation/' | relative_url }}" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">On-Prem Installation</span>
    <span class="text-xs text-slate-500">Docker Compose and Kubernetes, outside AWS Marketplace</span>
    <span class="ml-auto text-sm text-slate-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">→</span>
  </a>
</div>

</div>
