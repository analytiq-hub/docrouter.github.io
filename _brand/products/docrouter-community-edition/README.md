# DocRouter Community Edition

The self-hosted DocRouter AMI on AWS Marketplace (release 1: plain AMI, no AWS permissions on the
instance). The in-app brand is **Smart Document Router**; this name is used for the listing.

- **Marketplace product name:** DocRouter Community Edition
- **SKU:** `DOCROUTER-CE-AMI`
- **Product type:** Software → AMI-based (single AMI)
- **Source:** [github.com/analytiq-hub/doc-router](https://github.com/analytiq-hub/doc-router) (Apache 2.0)
- **AMI plan:** `docs/aws_marketplace_ami_plan.md` in the doc-router repository

## Logos

Built by `_brand/build_product_logos.py` (do not edit the files by hand). Transparent backgrounds.

| File | Size | Use |
|---|---|---|
| `logo-aws-marketplace.png` / `.svg` | 640 × 320 | **The AWS Marketplace product logo** (2:1): the listing page shows the logo small in a wide box, so the text takes most of the width |
| `logo-square.png` / `.svg` | 640 × 640 | Square logo (1:1); light backgrounds. Too small on the Marketplace page: its product line is a few pixels tall there |
| `logo-wide.png` / `.svg` | 640 × 320 | Wide logo (2:1); website headers |
| `mark.png` / `.svg` | 512 × 512 | Icon, favicon source |
| `*-white.*` | same | Dark backgrounds |

Design: the DocRouter mark in the warm site gradient, "DocRouter" with "Community Edition" under it
in a smaller size, exactly as wide as "DocRouter". DocRouter Delta uses the same lockup and the
same colors (the products are not told apart by color), with "Delta" under "DocRouter", larger and in
the title font.

## Screenshots

`screenshots/`, 1600 × 1000, taken from the real app by `tests-ui/demo/marketplace-ce/shoot.ts` in the
doc-router repository (see that file to retake them):

| File | Shows |
|---|---|
| `01-documents.png` | Document list |
| `02-config-agent.png` | The chat agent creating a tag, schema and prompt and running the extraction |
| `03-extraction-review.png` | Extracted fields next to the PDF, ready for review |
| `04-schema-editor.png` | Schema editor |
| `05-prompts.png` | Versioned prompts, with tag, schema and model |
| `06-workflow.png` | Workflow editor (document split, OCR, LLM, Python code steps) |

The data is the synthetic insurance claim set from the Datos demo.

## Listing text (Partner Central → Products and services → Product details)

Check each field's character limit in the form; trim the long description if needed.

**Product title**

> DocRouter Community Edition

**Short description**

> Turn documents into structured data in your own AWS account. DocRouter combines OCR and large
> language models with human review: classify documents, extract the fields you define, review and
> correct the results, and send them to your ERP or other systems. Open source; bring your own LLM
> keys.

**Long description**

> DocRouter is an open-source document processing platform for teams that handle forms, invoices,
> claims, contracts and other business documents.
>
> Upload documents through the web app or the API. DocRouter reads them with OCR and large language
> models, routes them by tag, and extracts the data you define with your own prompts and JSON schemas.
> Reviewers check and correct the results in the browser before they are exported to your ERP or
> other systems. Knowledge bases let users search and chat across document collections, and a visual
> workflow builder connects processing steps with webhooks and HTTP calls.
>
> DocRouter Community Edition runs entirely on one EC2 instance in your AWS account: the web app, API,
> background workers and the database. Your documents and extracted data stay in your environment.
> You choose the LLM providers (for example OpenAI, Anthropic, Google Gemini, Mistral) and enter your
> own API keys; LLM usage is billed by those providers.
>
> The instance starts with HTTPS (a self-signed certificate you can replace) and an administrator
> account whose initial password is the EC2 instance ID; you are asked to set a new password at first
> sign-in. Email is optional: without it, administrators add users and share invitation links; with
> SMTP configured, users can register and receive invitations by email.
>
> Includes a REST API, a Python and TypeScript SDK, and an MCP server for AI assistants.

**Highlights**

> 1. Runs in your own AWS account: documents and extracted data never leave your environment.
> 2. OCR plus LLM extraction against your own schemas, with human review before export.
> 3. Open source (Apache 2.0); bring your own LLM keys from OpenAI, Anthropic, Google or Mistral.

**Categories** (pick in the form): Machine Learning → Document processing / Intelligent document
processing; Business Applications.

**Search keywords**

> document processing, intelligent document processing, IDP, OCR, data extraction, LLM, invoice
> processing, claims processing, human in the loop, ERP integration

**Support details**

> Email: andrei@docrouter.ai (the address on docrouter.ai/support; switch to a shared support
> address if one is created)
> Documentation: https://docrouter.ai/docs/

**Learning resources**

> - Documentation: https://docrouter.ai/docs/
> - Source code: https://github.com/analytiq-hub/doc-router

## Version details (filled in when the AMI exists)

- **OS:** Ubuntu 24.04 LTS (x86_64) · **OS user name:** `ubuntu` · **Scanning port:** 22
- **Instance types:** `t3.xlarge` (evaluation), `m6i.xlarge` (recommended), `m6i.2xlarge`
- **Security group:** TCP 443 and 80 from the buyer's network; TCP 22 for administration
- **Access endpoint:** https, port 443, path empty

**Usage instructions** (max 4,000 characters)

> 1. Launch the instance with a security group that allows HTTPS (443) and HTTP (80) from your
>    network, and SSH (22) for administration.
> 2. Open https://<public DNS of the instance>/ and accept the self-signed certificate warning.
> 3. Sign in as `admin` with the EC2 instance ID as the password. You will be asked to set a new
>    password.
> 4. Under Settings, add your LLM provider API keys, create users or configure SMTP for email.
> 5. To use your own domain, set NEXTAUTH_URL in /etc/docrouter/override.env and replace the
>    certificate in /etc/docrouter/tls/, or put an Application Load Balancer with an ACM certificate
>    in front of the instance.
> 6. Back up with `sudo docrouter-backup` (daily backups are kept on the instance; copy them off or use
>    EBS snapshots). Upgrade with `sudo docrouter-upgrade <version>`. Enable termination protection.

(Steps 5 and 6 depend on Phase 2 of the AMI plan; keep them in sync with what ships.)

## Still to decide

- Pricing model (hourly per instance type, with or without annual and a 5–31 day free trial). The
  model cannot be changed after the public offer is created.
- EULA: Standard Contract for AWS Marketplace or custom terms (mention Apache 2.0 and the bundled
  SSPL MongoDB components).
- Support email address and response times.
