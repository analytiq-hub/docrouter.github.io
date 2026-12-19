---
layout: docs
title: "AWS Marketplace"
permalink: /docs/aws-marketplace/
description: "Run DocRouter in your own AWS account from AWS Marketplace: DocRouter Community Edition and DocRouter Delta, billed through your AWS account."
---

DocRouter is sold on AWS Marketplace as two products. Both run in your own AWS account and Region. Your documents and extracted data stay in your environment, and the software fee appears on your AWS bill.

| Product | AWS Marketplace listing | Install guide |
| ------- | ----------------------- | ------------- |
| **DocRouter Community Edition** | [View on AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-atvmg2emhy25w) | [Community Edition on AWS Marketplace]({{ '/docs/aws-marketplace-community-edition/' | relative_url }}) |
| **DocRouter Delta** | [View on AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-ztcfsggkl64mc) | [DocRouter Delta on AWS Marketplace]({{ '/docs/aws-marketplace-delta/' | relative_url }}) |

Need a custom price, contract length or payment schedule? See [Private Offers]({{ '/docs/aws-marketplace-private-offers/' | relative_url }}).

## Which product?

| | Community Edition | Delta |
| --- | --- | --- |
| **Delivery** | AMI with CloudFormation: the stack creates a VPC (or uses yours), an S3 bucket, an IAM role and the instance | AMI with CloudFormation: the stack also creates the database, or connects to yours |
| **Where data lives** | On the EC2 instance's encrypted disk (database and documents) | Documents in an Amazon S3 bucket; everything else in PostgreSQL. The instance holds no data |
| **Database** | MongoDB on the instance | PostgreSQL 18 in Amazon Aurora Serverless v2 or Amazon RDS, created by the stack, or your existing Aurora or RDS PostgreSQL database |
| **OCR and LLMs** | Amazon Textract and Amazon Bedrock through the instance's IAM role; other LLM providers with your own API keys | Amazon Textract and Amazon Bedrock through the instance's IAM role; OpenAI, Anthropic, Google Gemini, Mistral, Azure and other providers with your own API keys |
| **Upgrades** | On the instance: `sudo docrouter-upgrade vX.Y.Z` | Update the stack with the new version's AMI; the instance is replaced and the data stays |
| **Backups** | `sudo docrouter-backup` over SSH (daily backups kept on the instance) | Managed by Amazon RDS (automated backups, snapshots) |
| **Instance types** | t3.xlarge (evaluation), m6i.xlarge (recommended), m6i.2xlarge, m7i.xlarge, m7i.2xlarge | m6i.large (minimum), m6i.xlarge (recommended), m6i.2xlarge, m7i.xlarge, m7i.2xlarge |
| **Source** | Open source ([Apache 2.0](https://github.com/analytiq-hub/doc-router)) | Proprietary |

Choose **Community Edition** for a self-contained deployment on one instance: an evaluation, a team, or a department. Choose **Delta** when you want a managed database with RDS backups and scaling, documents in S3, cases, PostgreSQL row-level security between teams, sign-in through your identity provider (OpenID Connect), and upgrades by stack update.

## Pricing and free trial

Both products are billed through your AWS account: an hourly software fee per instance type, or a 12-month contract, plus the AWS resources you run (EC2, and for Delta the database). Both offer a 14-day free trial of the software fee; AWS resources are billed during the trial. Current prices are on each AWS Marketplace listing.

Amazon Textract, Amazon Bedrock and the other AWS services DocRouter calls are billed by AWS at AWS's prices. LLM providers outside AWS bill you directly.

## AWS Regions

| Region | Community Edition | Delta |
| ------ | :---------------: | :---: |
| US East (N. Virginia) `us-east-1` | ✓ | ✓ |
| US East (Ohio) `us-east-2` | ✓ | ✓ |
| US West (N. California) `us-west-1` | ✓ | ✓ |
| US West (Oregon) `us-west-2` | ✓ | ✓ |
| Canada (Central) `ca-central-1` | ✓ | ✓ |
| Europe (Ireland) `eu-west-1` | ✓ | ✓ |
| Europe (London) `eu-west-2` | ✓ | ✓ |
| Europe (Paris) `eu-west-3` | ✓ | ✓ |
| Europe (Frankfurt) `eu-central-1` | ✓ | ✓ |
| Asia Pacific (Tokyo) `ap-northeast-1` | | ✓ |
| Asia Pacific (Seoul) `ap-northeast-2` | ✓ | ✓ |
| Asia Pacific (Mumbai) `ap-south-1` | | ✓ |
| Asia Pacific (Singapore) `ap-southeast-1` | ✓ | ✓ |
| Asia Pacific (Sydney) `ap-southeast-2` | ✓ | ✓ |

Amazon Bedrock models differ by Region. After installing, **Check AWS setup** (System > AWS) shows which models your account can call.

## Support

Email [andrei@docrouter.ai](mailto:andrei@docrouter.ai) with your AWS account ID, the product and the version. See also [Support]({{ '/support/' | relative_url }}).

## Related

- [AWS Configuration]({{ '/docs/aws-configuration/' | relative_url }}): Amazon Bedrock model access and Amazon SES setup
- [LLM Configuration]({{ '/docs/llm-configuration/' | relative_url }}): LLM providers and API keys
- [On-Prem Installation]({{ '/docs/on-prem-installation/' | relative_url }}): Docker Compose and Kubernetes, outside AWS Marketplace
