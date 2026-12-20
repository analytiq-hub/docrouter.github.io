# DocRouter Delta

The enterprise DocRouter on AWS Marketplace: an AMI deployed by a CloudFormation stack that also creates
its S3 bucket, IAM role, secrets and PostgreSQL database (Aurora or RDS), or connects to the buyer's own.
OCR with Amazon Textract; LLMs on Amazon Bedrock through the instance's role, or from other providers
(OpenAI, Anthropic, Google Gemini and others) with the buyer's own API keys.

- **Marketplace product name:** DocRouter Delta
- **SKU:** `DOCROUTER-DELTA-AMI-CFN`
- **Product type:** Server product → AMI, one delivery option: **AMI with CloudFormation** (no standalone
  AMI: the instance needs the stack's database, bucket and role)
- **Source:** proprietary (the doc-router-delta repository, private)
- **Version text:** in doc-router-delta, `deploy/ami/listing.md` (the delivery option's title,
  descriptions and usage instructions, Regions) and `deploy/ami/release-notes.md` (a section per
  version); `uv run aws-marketplace` submits them (its `deploy/ami/README.md`, "Submit"

## Logos

Built by `_brand/build_product_logos.py` (do not edit the files by hand). Transparent backgrounds.

| File | Size | Use |
|---|---|---|
| `logo-aws-marketplace.png` / `.svg` | 640 × 320 | **The AWS Marketplace product logo** (2:1): the listing page shows the logo small in a wide box, so the text takes most of the width |
| `logo-square.png` / `.svg` | 640 × 640 | Square logo (1:1); light backgrounds. Too small on the Marketplace page: its product line is a few pixels tall there |
| `logo-wide.png` / `.svg` | 640 × 320 | Wide logo (2:1); website headers |
| `mark.png` / `.svg` | 512 × 512 | Icon |
| `*-white.*` | same | Dark backgrounds |

Design: the same lockup and the same colors as DocRouter Community Edition (warm gradient on the mark,
"Delta" in the same coral, #FF7A45; #FFB27A on dark backgrounds): the products are not told apart by
color. Square (stacked) logo: "DocRouter" with "Delta" under it, in the title font at 1.7 times the
size of "Community Edition", so the short word fills the line. Wide (horizontal) logo: "DocRouter
Delta" on one line, centered on the mark, "Delta" in the accent color. The Marketplace logo
(logo-aws-marketplace) changed color with it; the new one is live on the listing since 2026-12-20
(uploaded as `docrouter-delta/logo-aws-marketplace-v2.png` in the listing artifacts bucket, set by an
`UpdateInformation` change set). After a logo change, upload it under a new name and send a new change set.

## Screenshots

`screenshots/`, 1600 × 1000, from the real app (DocRouter Delta at its 2026-12-15 version) with the
synthetic insurance claim set of the Datos demo, the same data as Community Edition's:

| File | Shows |
|---|---|
| `01-documents.png` | Document list, with tags, OCR and extraction state |
| `02-extraction-review.png` | A repair estimate (`08_estimate_summary.pdf`, case CLAIM-AUTO-0001) next to the fields extracted from it, its line items expanded |
| `03-case.png` | A claim's case and its documents |
| `04-schema-editor.png` | Schema editor (field builder) |
| `05-prompts.png` | Versioned prompts, each with its tags, schema and Bedrock model |
| `06-bedrock-models.png` | System > LLM providers: the Amazon Bedrock models, with Chat, tests, limits and prices |
| `07-flow.png` | Flow editor, the Surgery schedule flow (as in doc-router): a document upload is split into pages, OCR and an LLM read each page, and Python code groups the pages by patient |
| `08-ocr-plugins.png` | System > Plugins: the OCR engines (Amazon Textract, Mistral OCR and the embedded PDF text built in; Docling, PaddleOCR and Tesseract on AWS Lambda) |

How they were taken: a copy of the developer database (`uv run db backup dev`, loaded into a
throwaway database), the app on it with workers off, the four OCR-comparison test scans removed, the
prompts moved off the retired Claude Haiku 4.5 the development-only OCR plugin removed, and doc-router's Surgery schedule flow recreated in the copy, then a headless Chrome (Playwright)
signed in as the admin and captured each page. The in-app name is still "Smart Document Router", as
in Community Edition.

## Listing text (Partner Central → Products and services → Product details)

Check each field's character limit in the form; trim the long description if needed. AWS services are
named in full the first time, as Marketplace's reviewers ask.

**Product title**

> DocRouter Delta

**Short description**

> Turn business documents into structured data in your own AWS account. DocRouter Delta reads documents
> with Amazon Textract, extracts the fields you define with LLMs on Amazon Bedrock or the provider of
> your choice, and lets your team review the results before they go to your systems. Deployed by CloudFormation with Aurora or RDS.

**Long description**

> DocRouter Delta is a document processing platform for teams that handle claims, invoices, forms,
> contracts and other business documents at volume.
>
> Documents arrive through the web app, the REST API or connectors such as an Amazon S3 bucket.
> DocRouter Delta reads them with Amazon Textract, tags and routes them with rules, and extracts the
> data you define with versioned prompts and JSON schemas, run by the LLMs you choose: on Amazon
> Bedrock (Anthropic Claude, OpenAI and others) through the instance's IAM role, or from OpenAI,
> Anthropic, Google Gemini, Mistral, Azure and other providers with your own API keys. Reviewers check
> and correct the extracted fields next to the document. Cases group a matter's documents; knowledge
> bases (pgvector) let users search and chat across
> collections; flows chain processing steps; webhooks send results to your systems. Bulk runs process
> thousands of documents with per-model concurrency limits, and retention rules delete what you no
> longer need.
>
> A CloudFormation stack deploys everything in your AWS account: the EC2 instance, a PostgreSQL 18
> database in Amazon Aurora Serverless v2 or Amazon RDS (or your existing one), an Amazon S3 bucket,
> secrets in AWS Secrets Manager and a least-privilege IAM role. The instance holds no data and needs
> no AWS access keys; upgrading is a stack update with the new version's AMI. Encryption uses AWS-managed
> keys or your AWS KMS key, and database connections use TLS.
>
> Teams are isolated by PostgreSQL row-level security. Users sign in with passwords or your identity
> provider (OpenID Connect). Amazon Textract, Amazon Bedrock and the database are billed to your AWS
> account at AWS's prices. With Amazon Bedrock, documents stay within AWS; an LLM provider outside AWS
> receives the text it is asked to process and bills you directly.

**Highlights**

> 1. Runs in your AWS account: documents in your S3 bucket, data in your Aurora or RDS database, OCR
>    with Amazon Textract and LLMs on Amazon Bedrock through the instance's IAM role, no AWS access keys.
> 2. Extraction you control: your schemas and versioned prompts, LLMs on Amazon Bedrock or from OpenAI,
>    Anthropic, Google and others with your own keys, human review, and webhooks to your systems.
> 3. One CloudFormation stack: a new Aurora or RDS database or your own, least-privilege IAM, KMS
>    encryption, upgrades by updating the stack.

**Categories** (pick in the form): Machine Learning → Document processing / Intelligent document
processing; Business Applications.

**Search keywords**

> intelligent document processing, IDP, OCR, Amazon Textract, Amazon Bedrock, data extraction, LLM,
> claims processing, invoice processing, human in the loop

**Support details**

> Email: andrei@docrouter.ai (as for Community Edition; switch to a shared support address if one is
> created)
> Documentation: https://docrouter.ai/docs/

**Learning resources**

> - Documentation: https://docrouter.ai/docs/

## Version details

In doc-router-delta: `deploy/ami/listing.md` and `deploy/ami/release-notes.md` (the text), submitted by
`uv run aws-marketplace` (`deploy/ami/README.md`, "Submit").

- **OS:** Ubuntu 24.04 LTS (x86_64) · **OS user name:** `ubuntu` · **Scanning port:** 22
- **Instance types:** `m6i.large`, `m6i.xlarge` (recommended), `m6i.2xlarge`, `m7i.xlarge`,
  `m7i.2xlarge` (the template's list)

## Still to decide

- **Pricing**, hourly per instance type (the model cannot be changed after the public offer is
  created; instance types can change only every 90–120 days):

  | Instance type | Hourly price | Annual price (optional) |
  |---|---|---|
  | m6i.large | $ ___ | $ ___ |
  | m6i.xlarge | $ ___ | $ ___ |
  | m6i.2xlarge | $ ___ | $ ___ |
  | m7i.xlarge | $ ___ | $ ___ |
  | m7i.2xlarge | $ ___ | $ ___ |

- **Free trial:** none, or 5–31 days (the software fee only; AWS resources are still billed).
- **EULA:** the Standard Contract for AWS Marketplace or custom terms.
- **Refund policy:** the text Marketplace shows buyers (for example: no refunds for hourly usage;
  annual subscriptions refunded pro rata within 30 days).
- **Support:** the address and response times.
