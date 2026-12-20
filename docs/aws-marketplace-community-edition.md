---
layout: docs
title: "DocRouter Community Edition in AWS Marketplace"
permalink: /docs/aws-marketplace-community-edition/
description: "Install DocRouter Community Edition from AWS Marketplace with a CloudFormation stack that creates its VPC, S3 bucket and IAM role. First sign-in, backups, upgrades and uninstall."
creates:
  - icon: globe
    title: "Network:"
    text: "an Amazon Virtual Private Cloud (Amazon VPC) with a public subnet, or the VPC and subnet you give."
  - icon: archive
    title: "Amazon Simple Storage Service (Amazon S3) bucket"
    text: "for Textract's input: encrypted, public access blocked, staged files deleted after a day."
  - icon: shield
    title: "AWS Identity and Access Management (IAM) role"
    text: "with only the permissions DocRouter uses: Amazon Textract, the bucket, Amazon Bedrock, and Amazon Simple Email Service (Amazon SES) and your AWS Key Management Service (AWS KMS) key when you choose them. No access keys are stored."
  - icon: lock
    title: "Security group:"
    text: "HTTPS (443, with 80 redirecting to it) for your users and SSH (22) for your administrators, each from the network you give."
  - icon: server
    title: "The DocRouter instance,"
    text: "with an encrypted disk that holds the database and documents, and termination protection."
ranges:
  - title: "One computer:"
    text: "your public IP address followed by `/32`, for example `198.51.100.7/32`. Search \"what is my IP\" to find it."
  - title: "An office or VPN network:"
    text: "its range, for example `203.0.113.0/24`. Ask your network team."
  - title: "Anyone (HTTPS only):"
    text: "`0.0.0.0/0` allows all IP addresses to reach the sign-in page."
---

<div class="docs-compact" markdown="1">

<div class="not-prose max-w-md mb-6">
  {% include aws-marketplace-card.html product="ce" logo=true %}
</div>

DocRouter Community Edition is the open-source DocRouter ([Apache 2.0](https://github.com/analytiq-hub/doc-router)) packaged as an Amazon Machine Image (AMI) in [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-atvmg2emhy25w). One Amazon Elastic Compute Cloud (Amazon EC2) instance in your AWS account runs everything: the web app, the API, the background workers and the database. The database and documents are kept on the instance's encrypted disk.

Upload documents through the web app or the API. DocRouter reads them with OCR (Amazon Textract) and large language models, routes them by [tag]({{ '/docs/tags/' | relative_url }}), and extracts the data you define with your own [prompts]({{ '/docs/prompts/' | relative_url }}) and [schemas]({{ '/docs/schemas/' | relative_url }}). Reviewers check and correct the results in the browser before they go to your systems. Use LLMs on Amazon Bedrock, or other LLM providers with your own API keys ([LLM Configuration]({{ '/docs/llm-configuration/' | relative_url }})).

<p class="not-prose text-sm text-slate-600">Both products, Regions and pricing: <a href="{{ '/docs/aws-marketplace/' | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">AWS Marketplace overview →</a></p>

<div class="not-prose grid md:grid-cols-3 gap-4 my-6">
  <img src="{{ '/assets/images/aws-marketplace/community-edition/02-config-agent.png' | relative_url }}" alt="The chat agent creating a tag, schema and prompt and running the extraction" class="w-full rounded-lg shadow-md ring-1 ring-gray-200" />
  <img src="{{ '/assets/images/aws-marketplace/community-edition/03-extraction-review.png' | relative_url }}" alt="Extracted fields next to the PDF, ready for review" class="w-full rounded-lg shadow-md ring-1 ring-gray-200" />
  <img src="{{ '/assets/images/aws-marketplace/community-edition/06-workflow.png' | relative_url }}" alt="Workflow editor with document split, OCR, LLM and Python code steps" class="w-full rounded-lg shadow-md ring-1 ring-gray-200" />
</div>

## Install

<img src="{{ '/assets/images/aws-marketplace/community-edition/architecture.png' | relative_url }}" alt="DocRouter Community Edition on AWS: the CloudFormation stack creates the VPC, security group, IAM role, S3 bucket and the EC2 instance, which calls Amazon S3, Textract, Bedrock and optionally SES and KMS" class="w-full rounded-lg shadow-md ring-1 ring-gray-200 my-6" />

DocRouter Community Edition is installed with an AWS CloudFormation stack. It creates, in the Region you choose:

{% include icon-list-panel.html items=page.creates %}

<p class="not-prose -mt-3 mb-6 text-xs text-slate-500">DocRouter starts with the bucket and the role already configured for Amazon Textract and Bedrock.</p>

### Launch the stack
{: .step data-step="1"}

Subscribe on the [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-atvmg2emhy25w) (**View purchase options**, or **Try for free** for the 14-day trial) and continue to the configuration. Choose the delivery option **DocRouter with VPC, S3 bucket and IAM role (CloudFormation)** and launch the CloudFormation template. In **Configure stack options**, turn on termination protection.

### Fill in the parameters
{: .step data-step="2"}

The console shows the parameters in four groups.

**Instance**

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **DocRouter AMI** | Set by AWS Marketplace | Leave as is |
| **Instance type** | `m6i.xlarge` | `t3.xlarge` (evaluation), `m6i.xlarge` (recommended), `m6i.2xlarge`, `m7i.xlarge` or `m7i.2xlarge`. At least 16 GB of memory. |
| **Disk size (GiB)** | `100` | The root disk holds the database and documents (30 to 16,384 GiB). It can be grown later. |
{: .minimal-table .param-table}

**Access**

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Who may open DocRouter (HTTPS)** | None: required | The IPv4 range allowed to open DocRouter in a browser |
| **Who may connect with SSH** | None: required | The IPv4 range allowed to connect with SSH |
| **EC2 key pair for SSH** | Empty | An existing EC2 key pair (user `ubuntu`). Optional, but without one you cannot sign in over SSH to back up, restore or upgrade. |
{: .minimal-table .param-table}

Both ranges are CIDR blocks with no default, so the stack can't open the instance to the internet by accident:

{% include icon-list-panel.html items=page.ranges icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}

<p class="not-prose -mt-3 mb-6 text-xs text-slate-500">For SSH, use a /32 address or your administrators' network; avoid 0.0.0.0/0. You can change either range later by updating the stack.</p>

**Network (leave empty to create a new VPC)**

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Existing VPC** | Empty | A VPC ID (`vpc-...`), or leave empty to create a new VPC |
| **Existing public subnet** | Empty | A public subnet ID (`subnet-...`) in that VPC; the instance gets a public IP address. Give both the VPC and the subnet, or neither. |
{: .minimal-table .param-table}

**AWS services**

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Bedrock inference profiles** | `global` | `global`: Bedrock requests may be served in any AWS Region. `geo`: only within the Region's geography (US, EU, APAC), for data residency. Applied at creation; change it later in System > AWS. |
| **Amazon SES sender address** | Empty | A sender address verified in Amazon SES in this Region, or leave empty to set up email later (System > Email). Applied at creation; afterwards edit `/etc/docrouter/override.env`. |
| **KMS key for the bucket and the disk** | Empty | A KMS key ARN to encrypt the bucket and the disk, or leave empty for AWS-managed encryption. Its key policy must allow the instance role and Amazon EC2. |
{: .minimal-table .param-table}

### Create the stack
{: .step data-step="3"}

Acknowledge that the stack creates IAM resources and create it. It takes about 10 minutes.

### Sign in
{: .step data-step="4"}

Open the **SiteUrl** output (or **SiteUrlByIp**) and accept the self-signed certificate warning; you can install your own certificate later. Sign in as `admin` with the password shown in the **FirstSignIn** output (the instance ID, `i-...`), then set a new password.

### Check AWS and enable Bedrock
{: .step data-step="5"}

In **System > AWS**, click **Check AWS setup**: the bucket, Textract and Bedrock should all be ready.

To use Bedrock models, enable the AWS Bedrock provider in **System > LLM** and grant model access in the Amazon Bedrock console for this Region (see [Bedrock model access]({{ '/docs/aws-configuration/' | relative_url }}#bedrock-model-access)). If Check AWS setup says a model's AWS Marketplace subscription is not active, run the model once in the Bedrock console (Playground).

Then follow the [Quick Start Guide]({{ '/docs/quick-start/' | relative_url }}): create a tag and a prompt, upload documents with the tag, and see the extraction results.

## Administration

Connect over SSH as user `ubuntu`. Settings are in `/etc/docrouter/override.env`.

| Task | How |
| ---- | --- |
| **Back up** | `sudo docrouter-backup` writes the database and settings to `/var/backups/docrouter/`. A daily backup runs automatically and the last 7 are kept on the instance. Copy backups off the instance, or use EBS snapshots. |
| **Restore** | `sudo docrouter-restore <backup .tar>`, on the same or a fresh instance. After a restore, the admin password is the instance's ID until it is changed. |
| **Upgrade** | `sudo docrouter-upgrade vX.Y.Z`. It takes a backup first. To roll back, run `docrouter-upgrade` with the previous version, then `docrouter-restore` with that backup. |
| **Grow the disk** | Use **Modify volume** in the EC2 console, then `sudo docrouter-disk-grow`. |
{: .minimal-table}

Upgrade DocRouter on the instance, not by updating the stack. When you update the stack (for example to change an access range), keep the existing values for **DocRouter AMI** and **Disk size (GiB)**: changing them replaces the instance.

## Uninstall

Back up first. Then:

1. Turn off termination protection on the stack, and on the instance (EC2 > Actions > Instance settings > Change termination protection).
2. Empty the S3 bucket.
3. Delete the stack. This deletes the instance and its disk.

## Release notes and support

<div class="not-prose my-6 divide-y divide-slate-200 border-y border-slate-200">
  <a href="https://aws.amazon.com/marketplace/pp/prodview-atvmg2emhy25w" target="_blank" rel="noopener noreferrer" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Release notes</span>
    <span class="text-xs text-slate-500">Each version's notes, on the listing</span>
    <span class="ml-auto flex items-center gap-1 text-xs text-slate-400"><span class="hidden sm:inline">aws.amazon.com</span>{% include icons/external.svg class="w-3.5 h-3.5" %}</span>
  </a>
  <a href="{{ '/contact/' | relative_url }}" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Support</span>
    <span class="text-xs text-slate-500">Contact us with your AWS account ID and the version</span>
    <span class="ml-auto text-sm text-slate-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">→</span>
  </a>
</div>

</div>
