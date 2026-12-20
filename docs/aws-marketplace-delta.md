---
layout: docs
title: "DocRouter Delta in AWS Marketplace"
permalink: /docs/aws-marketplace-delta/
description: "Install DocRouter Delta from AWS Marketplace with CloudFormation: Aurora Serverless v2, RDS for PostgreSQL or your own database, S3, Secrets Manager and a least-privilege IAM role. Upgrades, database operations and uninstall."
creates:
  - icon: globe
    title: "Network:"
    text: "an Amazon Virtual Private Cloud (Amazon VPC) with a public subnet for the instance and two private subnets for the database, or the VPC and subnets you give."
  - icon: database
    title: "PostgreSQL 18 database"
    text: "with pgvector: Aurora Serverless v2 or RDS for PostgreSQL, encrypted, with automated backups, deletion protection and a final snapshot on delete. Or your existing Aurora or RDS PostgreSQL (16 or later, pgvector 0.8 or later): the stack creates DocRouter Delta's own database and two roles in it, and adds one rule to its security group."
  - icon: archive
    title: "Amazon S3 bucket"
    text: "for documents: encrypted, public access blocked, kept when the stack is deleted."
  - icon: key
    title: "Secrets in AWS Secrets Manager"
    text: "for the application and the database roles. No passwords are stored on the instance."
  - icon: shield
    title: "IAM role"
    text: "with only the permissions DocRouter Delta uses: the bucket, its secrets, Amazon Textract, Amazon Bedrock, and your AWS Key Management Service (AWS KMS) key when you choose one. No AWS access keys."
  - icon: lock
    title: "Security group:"
    text: "HTTPS (443, with 80 redirecting to it) for your users and SSH (22) for your administrators, each from the network you give."
  - icon: server
    title: "The DocRouter Delta instance,"
    text: "with an encrypted disk and IMDSv2. It holds no data."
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
  {% include aws-marketplace-card.html product="delta" logo=true %}
</div>

DocRouter Delta is the enterprise DocRouter in [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-ztcfsggkl64mc). An AWS CloudFormation stack deploys it in your AWS account with a PostgreSQL database in Amazon Aurora or Amazon Relational Database Service (Amazon RDS) (or your existing one), an Amazon Simple Storage Service (Amazon S3) bucket for documents, secrets in AWS Secrets Manager and a least-privilege AWS Identity and Access Management (IAM) role.

Documents arrive through the web app, the REST API or connectors such as an Amazon S3 bucket. DocRouter Delta reads them with Amazon Textract, tags and routes them with rules, and extracts the data you define with versioned prompts and JSON schemas. Reviewers check and correct the extracted fields next to the document. Cases group a matter's documents; knowledge bases (pgvector) let users search and chat across collections; flows chain processing steps; webhooks send results to your systems. Teams are isolated by PostgreSQL row-level security, and users sign in with passwords or your identity provider (OpenID Connect).

**LLMs:** models on Amazon Bedrock (Anthropic Claude, OpenAI and others) through the instance's IAM role, with no AWS access keys; or other LLM providers with your own API keys ([LLM Configuration]({{ '/docs/llm-configuration/' | relative_url }})). With Amazon Bedrock, documents stay within AWS. An LLM provider outside AWS receives the text it is asked to process and bills you directly.

<p class="not-prose text-sm text-slate-600">Both products, Regions and pricing: <a href="{{ '/docs/aws-marketplace/' | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">AWS Marketplace overview →</a></p>

<div class="not-prose grid md:grid-cols-3 gap-4 my-6">
  <img src="{{ '/assets/images/aws-marketplace/delta/02-extraction-review.png' | relative_url }}" alt="A repair estimate next to the fields extracted from it, line items expanded" class="w-full rounded-lg shadow-md ring-1 ring-gray-200" />
  <img src="{{ '/assets/images/aws-marketplace/delta/06-bedrock-models.png' | relative_url }}" alt="System > LLM providers: the Amazon Bedrock models with chat, tests, limits and prices" class="w-full rounded-lg shadow-md ring-1 ring-gray-200" />
  <img src="{{ '/assets/images/aws-marketplace/delta/07-flow.png' | relative_url }}" alt="Flow editor: a document is split into pages, OCR and an LLM read each page, and Python code groups the pages by patient" class="w-full rounded-lg shadow-md ring-1 ring-gray-200" />
</div>

## What the stack creates

<img src="{{ '/assets/images/aws-marketplace/delta/architecture.png' | relative_url }}" alt="DocRouter Delta on AWS: the CloudFormation stack creates the network, security groups, IAM role, secrets, S3 bucket and instance, and creates a new Aurora or RDS database or connects to an existing one in private subnets" class="w-full rounded-lg shadow-md ring-1 ring-gray-200 my-6" />

In the Region you choose:

{% include icon-list-panel.html items=page.creates %}

## Install

DocRouter Delta has one delivery option: **DocRouter Delta with Aurora, RDS or your PostgreSQL (CloudFormation)**. Subscribe on the [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-ztcfsggkl64mc) (**View purchase options**, or **Try for free** for the 14-day trial), continue to the configuration, and launch the CloudFormation template.

### Instance and access
{: .step data-step="1"}

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **DocRouter Delta AMI** | Set by AWS Marketplace | Leave as is when creating the stack. A newer AMI upgrades the stack (see [Upgrade](#upgrade)). |
| **Instance type** | `m6i.xlarge` | `m6i.large` (8 GB, the minimum), `m6i.xlarge` (16 GB, recommended), `m6i.2xlarge`, `m7i.xlarge` or `m7i.2xlarge` |
| **Who may open DocRouter Delta (HTTPS)** | None: required | The IPv4 range allowed to open DocRouter Delta in a browser |
| **Who may connect with SSH** | None: required | The IPv4 range allowed to connect with SSH |
| **EC2 key pair for SSH** | Empty | An existing EC2 key pair (user `ubuntu`), or leave empty. SSH logins need a key pair. |
{: .minimal-table .param-table}

Both ranges are CIDR blocks with no default, so the stack can't open the instance to the internet by accident:

{% include icon-list-panel.html items=page.ranges icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}

<p class="not-prose -mt-3 mb-6 text-xs text-slate-500">For SSH, use a /32 address or your administrators' network; avoid 0.0.0.0/0. You can change either range later by updating the stack.</p>

### Database
{: .step data-step="2"}

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Database** | `new` | `new`: the stack creates a PostgreSQL 18 database, billed to your account. `existing`: connect to your Aurora PostgreSQL or RDS for PostgreSQL database. Cannot be changed after creation. |
| **Database name** | `docrouter` | The database DocRouter Delta creates and uses; its roles are `<name>_migrate` and `<name>_app`. On a shared server, give each stack its own name. |
{: .minimal-table .param-table}

**New database** (Database `new`)

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Engine** | `aurora-postgresql` | `aurora-postgresql` (Aurora Serverless v2) or `postgres` (RDS for PostgreSQL) |
| **Aurora minimum capacity (ACUs)** | `0.5` | Aurora Serverless v2 minimum (1 ACU is about 2 GB of memory) |
| **Aurora maximum capacity (ACUs)** | `8` | Aurora Serverless v2 maximum |
| **RDS instance class** | `db.t4g.medium` | RDS for PostgreSQL only: `db.t4g.medium`, `db.t4g.large`, `db.m7g.large`, `db.m7g.xlarge`, `db.m7g.2xlarge`, `db.r7g.large`, `db.r7g.xlarge` or `db.r7g.2xlarge` |
| **RDS storage (GiB)** | `50` | RDS for PostgreSQL storage (gp3) at creation |
| **RDS maximum storage (GiB)** | `1000` | Storage grows automatically up to this |
| **RDS: standby in a second Availability Zone** | `false` | RDS for PostgreSQL only: `true` makes it Multi-AZ, for failover |
| **Backup retention (days)** | `7` | How long automated backups are kept (1 to 35 days) |
{: .minimal-table .param-table}

A new Aurora database has one instance. For an Aurora cluster with readers in several Availability Zones, create the cluster yourself and choose `existing`.

**Existing database** (Database `existing`)

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Endpoint** | Empty | The cluster's writer endpoint (or the instance endpoint), exactly as RDS shows it: TLS is verified against that name |
| **Port** | `5432` | The database's port |
| **Admin credentials secret** | Empty | The ARN of a Secrets Manager secret with the username and password of a user that may create databases and roles. An RDS-managed master user secret works. It is read only by DocRouter Delta's database setup, never copied. If the secret is encrypted with your own KMS key, give that key under **KMS key**. |
| **The database's security group** | Empty | Its security group (`sg-...`); the stack adds one rule allowing port 5432 from the instance. Leave empty to add that rule yourself. |
{: .minimal-table .param-table}

With an existing database, also give its VPC and a public subnet for the instance (below). The database must be Aurora PostgreSQL or RDS for PostgreSQL 16 or later, with pgvector 0.8 or later.

### Network (leave empty to create a new VPC)
{: .step data-step="3"}

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Existing VPC** | Empty | A VPC ID (`vpc-...`), or leave empty to create a new VPC. Required for an existing database: its VPC. |
| **Existing public subnet for the instance** | Empty | A public subnet in that VPC (with a route to an internet gateway); the instance gets a public IP address there. Give both the VPC and the subnet, or neither. |
| **Existing private subnets for a new database** | Empty | For a new database in an existing VPC: two or more private subnets in different Availability Zones, comma separated (`subnet-a,subnet-b`) |
{: .minimal-table .param-table}

### AWS services
{: .step data-step="4"}

| Parameter | Default | What to enter |
| --------- | ------- | ------------- |
| **Bedrock inference profiles** | `global` | `global`: Bedrock requests may be served in any AWS Region. `geo`: only within the Region's geography (US, EU, APAC), for data residency. Applied at creation; change it later in System > AWS. |
| **KMS key** | Empty | A KMS key ARN to encrypt the bucket, the instance's disk, the stack's secrets and a new database, or leave empty for AWS-managed keys. Its key policy must allow this account's IAM policies (the instance role), Amazon EC2 and Amazon RDS. |
{: .minimal-table .param-table}

### Create the stack
{: .step data-step="5"}

Acknowledge that the stack creates IAM resources and create it. It takes about 15 minutes with a new database, less with an existing one.

### Sign in
{: .step data-step="6"}

Open the **SiteUrl** output (or **SiteUrlByIp**) and accept the self-signed certificate warning. Sign in with the **FirstSignIn** output (user `admin`, password: the instance ID), then set a new password.

### Check AWS and choose models
{: .step data-step="7"}

In **System > AWS**, click **Check AWS setup**: the role, the bucket, Textract and Bedrock should be ready. Choose Bedrock models in **System > LLM providers**, and add other providers there with your own API keys.

Anthropic models on Bedrock need Anthropic's use case form, submitted once per AWS account in the Amazon Bedrock console. A model the account may not use answers "not available for this account"; ask your AWS account team. See also [Bedrock model access]({{ '/docs/aws-configuration/' | relative_url }}#bedrock-model-access).

Other stack outputs: **InstanceId**, **BucketName**, **InstanceRoleArn**, **DatabaseEndpoint** and **EnvSecretArn** (the application secret, needed to restore a database snapshot).

## Upgrade

Update the stack and change only the **DocRouter Delta AMI** parameter to the new version's AMI. The instance is replaced; documents, the database and settings stay, and the database is migrated when the new instance starts. Until the admin password is changed, it is the current instance ID.

## Database operations

Backups, snapshots, scaling and maintenance are in the Amazon RDS console. A new database has deletion protection and automated backups (kept for **Backup retention (days)**).

## Uninstall

1. Turn off the database's deletion protection (RDS console, **Modify**).
2. Delete the stack.

<p class="not-prose text-xs text-slate-500">Kept on purpose: the S3 bucket, the application secret in Secrets Manager and the new database's final snapshot. Delete them to remove all data. With an existing database, the database DocRouter Delta created in it stays.</p>

## Release notes and support

<div class="not-prose my-6 divide-y divide-slate-200 border-y border-slate-200">
  <a href="https://aws.amazon.com/marketplace/pp/prodview-ztcfsggkl64mc" target="_blank" rel="noopener noreferrer" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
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
