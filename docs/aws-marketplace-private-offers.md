---
layout: docs
title: "Private Offers on AWS Marketplace"
permalink: /docs/aws-marketplace-private-offers/
description: "Buy DocRouter Community Edition or DocRouter Delta through an AWS Marketplace private offer: custom price, contract length, payment schedule or EULA for your AWS account, billed on your AWS invoice."
---

A private offer is a version of a DocRouter AWS Marketplace listing made for your organization alone. It can carry a price, contract length, payment schedule or end user license agreement (EULA) that you negotiate with Analytiq (DocRouter.AI). These terms aren't public. Only the AWS accounts named in the offer can see and accept it.

Private offers are available for both [DocRouter Community Edition]({{ '/docs/aws-marketplace-community-edition/' | relative_url }}) and [DocRouter Delta]({{ '/docs/aws-marketplace-delta/' | relative_url }}).

## Why buy through a private offer

- **Terms that fit your purchase:** a negotiated hourly or annual price per instance type, a contract length other than 12 months, a payment schedule in installments, or your own EULA.
- **One bill:** charges appear on your AWS invoice like any other AWS Marketplace purchase, so there is no new vendor to onboard.
- **AWS spend commitments:** if your organization has an AWS spend commitment (Enterprise Discount Program or Private Pricing Agreement), AWS Marketplace purchases of eligible products can count toward it. Confirm eligibility with your AWS account team.
- **Same software:** a private offer changes only the commercial terms. The product and its installation are the same as on the public listing.

## How it works

1. **You ask for an offer.** [Contact us]({{ '/contact/' | relative_url }}) with the details listed below.
2. **We agree on the terms** and create the private offer in AWS Marketplace for your AWS account (or accounts).
3. **You receive the offer.** We send you a link to it. It also appears in the AWS Marketplace console under **Private offers**, on the **Available offers** tab; the Offer ID there opens the same page as our link.
4. **You review and accept it** in your AWS account: check the EULA, the duration, the price per instance type and, if there is one, the payment schedule. Then choose **Accept terms** or **Accept contract**, and confirm. A confirmation page summarizes the agreement.
5. **You install DocRouter** as described in the install guides: [Community Edition]({{ '/docs/aws-marketplace-community-edition/' | relative_url }}) or [Delta]({{ '/docs/aws-marketplace-delta/' | relative_url }}), both with CloudFormation. If DocRouter is already running in that account, accepting the offer changes its price; you don't need to launch a new instance.

<details class="my-4 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2" markdown="1">
<summary class="cursor-pointer font-medium text-gray-700">Can't see the offer?</summary>

- **"Page not found" (404):** sign in to the AWS account named in the offer, then open the link again.
- **No Private offers page, or no Accept button:** ask your AWS administrator for the **AWSMarketplaceManageSubscriptions** policy. Viewing offers alone also works with **AWSMarketplaceRead-only**.
- **Offer expired:** contact us and we'll extend it or send a new one.

</details>

## What we need from you

- **AWS account ID(s)** that will accept the offer: the account that runs DocRouter, or your AWS Organizations management (payer) account. An offer can name up to 25 accounts.
- **Product:** DocRouter Community Edition or DocRouter Delta.
- **Instance types** and **number of instances** you plan to run, and in which **AWS Regions**.
- **Term:** for example 12, 24 or 36 months, or a custom length.
- **Payment:** upfront, or in installments (for example quarterly or annually).
- **EULA:** our standard terms, or your own for us to review.
- **Start date** and the **name and email** of the person who will accept the offer.

## Pricing models

| Model | How it is billed |
| ----- | ---------------- |
| **Hourly with annual** | A negotiated hourly price per instance type, plus an optional long-term price for each instance type for the length of the offer. |
| **Payment schedule (installments)** | You pay the amounts on the dates listed in the offer, whatever your usage. The offer includes a number of instances per instance type. Instances beyond those are billed at the offer's hourly price. |

AWS resources (EC2, and for Delta the database) are billed by AWS as usual and are not part of the offer.

## Things to know

- **Expiry:** every offer has an expiration date, shown on the offer. After it, the offer can no longer be accepted. If yours has expired, contact us and we will extend it or send a new one.
- **Instance types and Regions:** an offer covers the instance types and Regions on the listing when the offer was created. If you need one that isn't in your offer, ask us for an updated offer.
- **AWS Organizations:** if you accept from the management account, the offer can be shared with the organization's member accounts. Member accounts already subscribed to the product must also accept the new offer to get its price. For AMI products, the management account can also share the license with member accounts through AWS License Manager.
- **Payer account:** if you accept with a payer account that won't run DocRouter itself, don't launch the software from the confirmation page. Launch it from the account that will run it.
- **When the agreement ends,** you move to the public price or lose the subscription, depending on the type of agreement. Ask us about renewal before the end date.

## AWS documentation

- [Private offers in AWS Marketplace](https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-private-offers.html) (AWS Marketplace Buyer Guide)
- [Viewing and subscribing to a private offer](https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-private-offers-subscribing.html)
- [Private offers page in AWS Marketplace](https://docs.aws.amazon.com/marketplace/latest/buyerguide/private-offers-page.html)

## Request a private offer

[Contact us]({{ '/contact/' | relative_url }}) or email [andrei@docrouter.ai](mailto:andrei@docrouter.ai) with the details above.
