---
layout: docs
title: "Private Offers on AWS Marketplace"
permalink: /docs/aws-marketplace-private-offers/
description: "Buy DocRouter Community Edition or DocRouter Delta through an AWS Marketplace private offer: custom price, contract length, payment schedule or EULA for your AWS account, billed on your AWS invoice."
why_buy:
  - icon: tag
    title: "Terms that fit your purchase:"
    text: "a negotiated hourly or annual price per instance type, a contract length other than 12 months, payment in installments, or your own EULA."
  - icon: document
    title: "One bill:"
    text: "charges appear on your AWS invoice like any other AWS Marketplace purchase. There is no new vendor to onboard."
  - icon: trend
    title: "AWS spend commitments:"
    text: "purchases of eligible products can count toward an EDP or Private Pricing Agreement. Confirm with your AWS account team."
  - icon: cube
    title: "Same software:"
    text: "a private offer changes only the commercial terms. The product and its installation are the same as on the public listing."
needs:
  - title: "AWS account ID(s)"
    text: "that will accept the offer: the account that runs DocRouter, or your AWS Organizations management (payer) account. An offer can name up to 25 accounts."
  - title: "Product:"
    text: "DocRouter Community Edition or DocRouter Delta."
  - title: "Instance types and number of instances"
    text: "you plan to run, and in which **AWS Regions**."
  - title: "Term:"
    text: "for example 12, 24 or 36 months, or a custom length."
  - title: "Payment:"
    text: "upfront, or in installments (for example quarterly or annually)."
  - title: "EULA:"
    text: "our standard terms, or your own for us to review."
  - title: "Start date and contact:"
    text: "when the offer should start, and the **name and email** of the person who will accept it."
pricing_models:
  - title: "Hourly with annual:"
    text: "a negotiated hourly price per instance type, plus an optional long-term price for each instance type for the length of the offer."
  - title: "Payment schedule (installments):"
    text: "you pay the amounts on the dates listed in the offer, whatever your usage. The offer includes a number of instances per instance type; instances beyond those are billed at the offer's hourly price."
things_to_know:
  - icon: clock
    title: "Expiry:"
    text: "every offer has an expiration date, shown on the offer. After it, the offer can no longer be accepted; contact us and we will extend it or send a new one."
  - icon: globe
    title: "Instance types and Regions:"
    text: "an offer covers the instance types and Regions on the listing when it was created. If you need one that isn't in your offer, ask us for an updated offer."
  - icon: building
    title: "AWS Organizations:"
    text: "accepted from the management account, the offer can be shared with member accounts. Members already subscribed must also accept it to get its price. For AMI products, the license can also be shared through AWS License Manager."
  - icon: card
    title: "Payer account:"
    text: "if you accept with a payer account that won't run DocRouter itself, don't launch the software from the confirmation page. Launch it from the account that will run it."
  - icon: refresh
    title: "When the agreement ends,"
    text: "you move to the public price or lose the subscription, depending on the type of agreement. Ask us about renewal before the end date."
---

<div class="not-prose rounded-xl bg-[#1a2b4c] text-white p-6 md:p-10 mb-10">
  <p class="enterprise-section-label text-blue-300 mb-3">AWS Marketplace</p>
  <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">Your terms, on your AWS bill</h2>
  <p class="text-slate-300 leading-relaxed mb-6 max-w-2xl">
    A private offer is a version of a DocRouter listing made for your organization alone, with a price, contract length, payment schedule or EULA negotiated with DocRouter.AI. Only the AWS accounts named in the offer can see and accept it.
  </p>
  <div class="flex flex-wrap gap-3">
    <a href="{{ '/contact/' | relative_url }}" class="inline-flex items-center justify-center px-5 py-2.5 rounded-lg font-semibold text-sm bg-white text-[#1a2b4c] hover:bg-blue-50 no-underline transition-colors">Request a private offer</a>
    <a href="#how-it-works" class="inline-flex items-center justify-center px-5 py-2.5 rounded-lg font-semibold text-sm border border-white/30 text-white hover:bg-white/10 no-underline transition-colors">How it works ↓</a>
  </div>
</div>

Private offers are available for both [DocRouter Community Edition]({{ '/docs/aws-marketplace-community-edition/' | relative_url }}) and [DocRouter Delta]({{ '/docs/aws-marketplace-delta/' | relative_url }}).

## Why buy through a private offer

{% include icon-list-panel.html items=page.why_buy %}

## How it works

<div class="not-prose my-6">
  <ol class="relative list-none p-0 m-0">
    <li class="relative flex gap-4 pb-7">
      <div class="absolute left-3 top-6 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-6 h-6 rounded-full border border-slate-300 bg-white text-xs font-medium text-slate-500 flex items-center justify-center">1</div>
      <div>
        <h3 class="text-base font-semibold text-[#1a2b4c] leading-6 m-0 mb-1">You ask for an offer</h3>
        <p class="text-sm text-slate-600 m-0"><a href="{{ '/contact/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Contact us</a> with the <a href="#what-we-need-from-you" class="text-blue-600 hover:text-blue-800 no-underline font-medium">details listed below</a>.</p>
      </div>
    </li>
    <li class="relative flex gap-4 pb-7">
      <div class="absolute left-3 top-6 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-6 h-6 rounded-full border border-slate-300 bg-white text-xs font-medium text-slate-500 flex items-center justify-center">2</div>
      <div>
        <h3 class="text-base font-semibold text-[#1a2b4c] leading-6 m-0 mb-1">We agree on the terms</h3>
        <p class="text-sm text-slate-600 m-0">We create the private offer in AWS Marketplace for your AWS account (or accounts).</p>
      </div>
    </li>
    <li class="relative flex gap-4 pb-7">
      <div class="absolute left-3 top-6 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-6 h-6 rounded-full border border-slate-300 bg-white text-xs font-medium text-slate-500 flex items-center justify-center">3</div>
      <div>
        <h3 class="text-base font-semibold text-[#1a2b4c] leading-6 m-0 mb-1">You receive the offer</h3>
        <p class="text-sm text-slate-600 m-0">We send you a link to it. It also appears in the AWS Marketplace console under <strong>Private offers</strong>, on the <strong>Available offers</strong> tab; the Offer ID there opens the same page as our link.</p>
      </div>
    </li>
    <li class="relative flex gap-4 pb-7">
      <div class="absolute left-3 top-6 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-6 h-6 rounded-full border border-slate-300 bg-white text-xs font-medium text-slate-500 flex items-center justify-center">4</div>
      <div>
        <h3 class="text-base font-semibold text-[#1a2b4c] leading-6 m-0 mb-1">You review and accept it</h3>
        <p class="text-sm text-slate-600 m-0">In your AWS account, check the EULA, the duration, the price per instance type and, if there is one, the payment schedule. Then choose <strong>Accept terms</strong> or <strong>Accept contract</strong>, and confirm. A confirmation page summarizes the agreement.</p>
      </div>
    </li>
    <li class="relative flex gap-4">
      <div class="relative flex-shrink-0 w-6 h-6 rounded-full border border-blue-500 bg-white text-blue-600 flex items-center justify-center"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg></div>
      <div>
        <h3 class="text-base font-semibold text-[#1a2b4c] leading-6 m-0 mb-1">You install DocRouter</h3>
        <p class="text-sm text-slate-600 m-0">Follow the install guide for <a href="{{ '/docs/aws-marketplace-community-edition/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Community Edition</a> or <a href="{{ '/docs/aws-marketplace-delta/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Delta</a>, both with CloudFormation. If DocRouter is already running in that account, accepting the offer changes its price; you don't need to launch a new instance.</p>
      </div>
    </li>
  </ol>

  <details class="group mt-6">
    <summary class="inline-flex items-center gap-1.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm text-slate-500 hover:text-[#1a2b4c] transition-colors">
      <svg class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 group-open:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7"/></svg>
      Can't see the offer?
    </summary>
    <div class="mt-3 ml-1.5 pl-4 border-l border-slate-200 space-y-2 text-sm text-slate-600">
      <p class="m-0"><span class="font-medium text-[#1a2b4c]">"Page not found" (404):</span> sign in to the AWS account named in the offer, then open the link again.</p>
      <p class="m-0"><span class="font-medium text-[#1a2b4c]">No Private offers page, or no Accept button:</span> ask your AWS administrator for the AWSMarketplaceManageSubscriptions policy. Viewing offers alone also works with AWSMarketplaceRead-only.</p>
      <p class="m-0"><span class="font-medium text-[#1a2b4c]">Offer expired:</span> <a href="{{ '/contact/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline">contact us</a> and we'll extend it or send a new one.</p>
    </div>
  </details>
</div>

## What we need from you

{% include checklist-panel.html items=page.needs %}

## Pricing models

{% include icon-list-panel.html items=page.pricing_models icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}

<p class="not-prose -mt-3 mb-6 text-xs text-slate-500">AWS resources (EC2, and for Delta the database) are billed by AWS as usual.</p>

## Things to know

{% include icon-list-panel.html items=page.things_to_know %}

## AWS documentation

<div class="not-prose my-6 divide-y divide-slate-200 border-y border-slate-200">
  <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-private-offers.html" target="_blank" rel="noopener noreferrer" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Private offers in AWS Marketplace</span>
    <span class="text-xs text-slate-500">AWS Marketplace Buyer Guide</span>
    <span class="ml-auto flex items-center gap-1 text-xs text-slate-400"><span class="hidden sm:inline">docs.aws.amazon.com</span>{% include icons/external.svg class="w-3.5 h-3.5" %}</span>
  </a>
  <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-private-offers-subscribing.html" target="_blank" rel="noopener noreferrer" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Viewing and subscribing to a private offer</span>
    <span class="text-xs text-slate-500">Step by step, by product type</span>
    <span class="ml-auto flex items-center gap-1 text-xs text-slate-400"><span class="hidden sm:inline">docs.aws.amazon.com</span>{% include icons/external.svg class="w-3.5 h-3.5" %}</span>
  </a>
  <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/private-offers-page.html" target="_blank" rel="noopener noreferrer" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
    <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Private offers page</span>
    <span class="text-xs text-slate-500">Where offers appear in the console</span>
    <span class="ml-auto flex items-center gap-1 text-xs text-slate-400"><span class="hidden sm:inline">docs.aws.amazon.com</span>{% include icons/external.svg class="w-3.5 h-3.5" %}</span>
  </a>
</div>

<p class="not-prose mt-8 text-slate-600">
  Ready? <a href="{{ '/contact/' | relative_url }}" class="font-semibold text-blue-600 hover:text-blue-800 no-underline">Request a private offer →</a>
</p>
