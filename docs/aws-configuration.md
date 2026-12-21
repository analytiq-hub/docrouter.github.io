---
layout: docs
title: "AWS Configuration"
permalink: /docs/aws-configuration/
description: "Configure AWS for DocRouter on-prem: account setup, IAM user/role pattern, S3, Textract, SES, and Bedrock."
---

<div class="docs-compact" markdown="1">

Provision and connect AWS so DocRouter can use S3, Textract, optional SES, and optional Bedrock. Install the app first via [Docker Compose]({{ '/docs/docker-compose-install/' | relative_url }}) or [Kubernetes]({{ '/docs/kubernetes-install/' | relative_url }}). Overview: [On-Prem Installation]({{ '/docs/on-prem-installation/' | relative_url }}).

{% include aws-marketplace-callout.html title="Installing from AWS Marketplace?" text="The AWS CloudFormation stacks create the S3 bucket and a least-privilege IAM role for you. From this page you only need [Bedrock model access](#bedrock-model-access) and [SES setup](#ses-setup-optional)." %}

## Create an AWS account
{: .step data-step="1"}

1. Go to [https://aws.amazon.com](https://aws.amazon.com) and create an account (or use an existing organizational account).
2. Enable MFA on the root user; do **not** use root credentials for DocRouter.
3. Create an IAM admin user (or use AWS IAM Identity Center) for console work.
4. Choose a primary region. DocRouter defaults to **us-east-1** for AWS clients (S3, Textract, SES, Bedrock). Keep S3, Textract, and SES in the same region when possible.
5. (Recommended) Enable AWS CloudTrail in the account for audit and troubleshooting.

## Provision AWS resources
{: .step data-step="2"}

Create an S3 bucket for DocRouter's documents, and an IAM user and role as described in the next step: in the AWS console, or with your own infrastructure-as-code tool. The names must follow the naming convention below, because DocRouter derives the role from the user name.

## IAM roles, users, and permissions
{: .step data-step="3"}

DocRouter uses a **user + role** pattern. It authenticates with the IAM **user** access keys, then **assumes an IAM role** for S3 and Textract. Bedrock is invoked with the **user** credentials directly (not the assumed role).

### Naming convention (required)

The backend derives the role ARN from the IAM user name:

- IAM user: `{prefix}-app-user` (e.g. `docrouter-app-user`)
- IAM role: `{prefix}-app-role` (e.g. `docrouter-app-role`)

If the user name does not follow `{prefix}-{suffix}-user`, role assumption fails and Textract/S3 will not work.

### Resources to create

| Resource   | Name pattern           | Purpose                                     |
| ---------- | ---------------------- | ------------------------------------------- |
| IAM user   | `{prefix}-app-user`    | Long-lived access keys in `.env` / admin UI |
| IAM role   | `{prefix}-app-role`    | Assumed for S3 and Textract                 |
| S3 bucket  | Your choice            | Document storage and Textract staging       |
| Access key | (attached to user)     | Programmatic access                         |
{: .minimal-table}

### Permissions on the IAM role (`{prefix}-app-role`)

| Permission source                           | AWS service     | What DocRouter uses it for                                                          |
| ------------------------------------------- | --------------- | ----------------------------------------------------------------------------------- |
| Managed policy `AmazonTextractFullAccess`   | Amazon Textract | OCR on uploaded PDFs and images                                                     |
| Managed policy `AmazonSESFullAccess`        | Amazon SES      | Invitation, verification, and notification email                                    |
| Inline policy `{prefix}-app-role-s3-access` | Amazon S3       | `GetObject`, `PutObject`, `ListBucket`, `DeleteObject` on the DocRouter bucket only |
{: .minimal-table}

Recommended S3 bucket settings:

- Server-side encryption: AES-256
- Bucket policy grants the app role `s3:*` on bucket objects

### Permissions on the IAM user (`{prefix}-app-user`)

| Policy                                | Actions                                                           | Why on the user (not the role)                            |
| ------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------- |
| Inline `assume-{prefix}-app-role`     | `sts:AssumeRole` on `{prefix}-app-role`                           | Allows the app to assume the role for S3/Textract         |
| Inline `{prefix}-bedrock-user-policy` | `bedrock:InvokeModel` on foundation models and inference profiles | Bedrock auth uses user keys, not assumed-role credentials |
{: .minimal-table}

Bedrock policy on the user:

```json
{
  "Effect": "Allow",
  "Action": "bedrock:InvokeModel",
  "Resource": [
    "arn:aws:bedrock:*::foundation-model/*",
    "arn:aws:bedrock:*:*:inference-profile/*"
  ]
}
```

### Minimal manual IAM policy (if not using managed policies)

For least-privilege manual setup, attach equivalent permissions to the **role**:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:ListBucket",
        "s3:DeleteObject"
      ],
      "Resource": [
        "arn:aws:s3:::YOUR-BUCKET-NAME",
        "arn:aws:s3:::YOUR-BUCKET-NAME/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": [
        "textract:StartDocumentAnalysis",
        "textract:GetDocumentAnalysis",
        "textract:StartDocumentTextDetection",
        "textract:GetDocumentTextDetection"
      ],
      "Resource": "*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "ses:SendEmail",
        "ses:SendRawEmail"
      ],
      "Resource": "*"
    }
  ]
}
```

On the **user**, add `sts:AssumeRole` for the role ARN and `bedrock:InvokeModel` if you use Bedrock.

## AWS services used by DocRouter
{: .step data-step="4"}

| Service             | Required?                            | Used for                                                                    |
| ------------------- | ------------------------------------ | --------------------------------------------------------------------------- |
| **Amazon S3**       | Yes (for default OCR pipeline)       | Document binaries, Textract temp uploads, exports                           |
| **Amazon Textract** | Yes (unless team OCR mode is changed) | Default OCR engine (`textract` mode)                                        |
| **Amazon SES**      | Optional                             | Outbound email when `SES_FROM_EMAIL` is set; sender must be verified in SES |
| **Amazon Bedrock**  | Optional                             | Claude and embedding models via `bedrock` LLM provider                      |
| **AWS STS**         | Yes (with role pattern)              | `AssumeRole` from user to role                                              |
{: .minimal-table}

DocRouter does **not** require AWS Lambda, ECS, or EKS for on-prem installs; only the APIs above.

### Bedrock model access

After IAM is in place, open the **Amazon Bedrock** console → **Model access** (or **Foundation models**) and enable the models you plan to use, for example:

- `us.anthropic.claude-sonnet-4-6`
- `us.anthropic.claude-opus-4-6-v1`
- `cohere.embed-v4:0`
- `amazon.titan-embed-text-v2:0`

Enable `amazon.titan-embed-text-v2:0` even if you use no other Bedrock model: it is the default embedding model for knowledge bases, so search and chat need it unless a team chooses another embedding model.

Then enable the **Bedrock** provider in DocRouter (see [LLM Configuration]({{ '/docs/llm-configuration/' | relative_url }})).

### SES setup (optional)

1. Verify the sender address or domain in SES.
2. If the account is in the SES sandbox, verify recipient addresses or request production access.
3. Set `SES_FROM_EMAIL` in `.env` to the verified sender.

## Configure AWS in DocRouter
{: .step data-step="5"}

### Via `.env` (first boot)

Add to the project root `.env` (see `.env.example.aws_lightsail` in the [doc-router](https://github.com/analytiq-hub/doc-router) repository):

```bash
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET_NAME=your-company-docrouter-data
SES_FROM_EMAIL=noreply@yourdomain.com   # optional
```

On startup, after the admin user exists, these values are encrypted and stored in `cloud_config` (`type: "aws"`).

### Via admin UI (ongoing)

**Settings → System → AWS** (`/settings/account/development/aws-config`)

Stores access key ID, secret access key, and S3 bucket name in `cloud_config`. This overrides `.env` for runtime behavior.

### Verify

Check backend logs after restart:

- Success: AWS clients initialize and Textract runs on document upload
- Failure: `AWS credentials are not correct` or `AWS role assumption failed` — usually wrong keys, missing `AssumeRole`, or user/role naming mismatch

</div>
