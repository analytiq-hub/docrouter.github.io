---
layout: docs
title: "Private Offers on AWS Marketplace"
permalink: /docs/aws-marketplace-private-offers/
description: "Buy DocRouter Community Edition or DocRouter Delta through an AWS Marketplace private offer: custom price, contract length, payment schedule or EULA for your AWS account, billed on your AWS invoice."
---

<div class="not-prose relative overflow-hidden rounded-xl bg-[#1a2b4c] text-white p-6 md:p-10 mb-10">
  <div class="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-white/10 pointer-events-none"></div>
  <div class="absolute -right-4 -top-4 w-40 h-40 rounded-full border border-white/10 pointer-events-none"></div>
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

<div class="not-prose enterprise-card p-5 md:p-6 my-6">
  <ul class="grid sm:grid-cols-2 gap-x-8 gap-y-4 list-none p-0 m-0">
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Terms that fit your purchase:</strong> a negotiated hourly or annual price per instance type, a contract length other than 12 months, payment in installments, or your own EULA.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">One bill:</strong> charges appear on your AWS invoice like any other AWS Marketplace purchase. There is no new vendor to onboard.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">AWS spend commitments:</strong> if your organization has an AWS spend commitment (Enterprise Discount Program or Private Pricing Agreement), AWS Marketplace purchases of eligible products can count toward it. Confirm eligibility with your AWS account team.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Same software:</strong> a private offer changes only the commercial terms. The product and its installation are the same as on the public listing.</p>
    </li>
  </ul>
</div>

## How it works

<div class="not-prose my-6">
  <ol class="relative list-none p-0 m-0">
    <li class="relative flex gap-4 pb-8">
      <div class="absolute left-5 top-10 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-10 h-10 rounded-full bg-[#1a2b4c] text-white font-semibold flex items-center justify-center">1</div>
      <div class="pt-1.5">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <h3 class="text-base font-semibold text-[#1a2b4c] m-0">You ask for an offer</h3>
          <span class="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">You</span>
        </div>
        <p class="text-sm text-slate-600 m-0"><a href="{{ '/contact/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Contact us</a> with the <a href="#what-we-need-from-you" class="text-blue-600 hover:text-blue-800 no-underline font-medium">details listed below</a>.</p>
      </div>
    </li>
    <li class="relative flex gap-4 pb-8">
      <div class="absolute left-5 top-10 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-10 h-10 rounded-full bg-[#1a2b4c] text-white font-semibold flex items-center justify-center">2</div>
      <div class="pt-1.5">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <h3 class="text-base font-semibold text-[#1a2b4c] m-0">We agree on the terms</h3>
          <span class="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">DocRouter.AI</span>
        </div>
        <p class="text-sm text-slate-600 m-0">We create the private offer in AWS Marketplace for your AWS account (or accounts).</p>
      </div>
    </li>
    <li class="relative flex gap-4 pb-8">
      <div class="absolute left-5 top-10 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-10 h-10 rounded-full bg-[#1a2b4c] text-white font-semibold flex items-center justify-center">3</div>
      <div class="pt-1.5">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <h3 class="text-base font-semibold text-[#1a2b4c] m-0">You receive the offer</h3>
          <span class="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">DocRouter.AI</span>
        </div>
        <p class="text-sm text-slate-600 m-0">We send you a link to it. It also appears in the AWS Marketplace console under <strong>Private offers</strong>, on the <strong>Available offers</strong> tab; the Offer ID there opens the same page as our link.</p>
      </div>
    </li>
    <li class="relative flex gap-4 pb-8">
      <div class="absolute left-5 top-10 bottom-0 w-px bg-slate-200" aria-hidden="true"></div>
      <div class="relative flex-shrink-0 w-10 h-10 rounded-full bg-[#1a2b4c] text-white font-semibold flex items-center justify-center">4</div>
      <div class="pt-1.5">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <h3 class="text-base font-semibold text-[#1a2b4c] m-0">You review and accept it</h3>
          <span class="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">You</span>
        </div>
        <p class="text-sm text-slate-600 m-0">In your AWS account, check the EULA, the duration, the price per instance type and, if there is one, the payment schedule. Then choose <strong>Accept terms</strong> or <strong>Accept contract</strong>, and confirm. A confirmation page summarizes the agreement.</p>
      </div>
    </li>
    <li class="relative flex gap-4">
      <div class="relative flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      </div>
      <div class="pt-1.5">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <h3 class="text-base font-semibold text-[#1a2b4c] m-0">You install DocRouter</h3>
          <span class="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">You</span>
        </div>
        <p class="text-sm text-slate-600 m-0">Follow the install guide for <a href="{{ '/docs/aws-marketplace-community-edition/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Community Edition</a> or <a href="{{ '/docs/aws-marketplace-delta/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Delta</a>, both with CloudFormation. If DocRouter is already running in that account, accepting the offer changes its price; you don't need to launch a new instance.</p>
      </div>
    </li>
  </ol>

  <details class="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
    <summary class="cursor-pointer text-sm font-medium text-[#1a2b4c]">Can't see the offer?</summary>
    <ul class="mt-3 mb-1 space-y-2 text-sm text-slate-600 list-disc pl-5">
      <li><strong>"Page not found" (404):</strong> sign in to the AWS account named in the offer, then open the link again.</li>
      <li><strong>No Private offers page, or no Accept button:</strong> ask your AWS administrator for the <strong>AWSMarketplaceManageSubscriptions</strong> policy. Viewing offers alone also works with <strong>AWSMarketplaceRead-only</strong>.</li>
      <li><strong>Offer expired:</strong> contact us and we'll extend it or send a new one.</li>
    </ul>
  </details>
</div>

## What we need from you

<div class="not-prose enterprise-card p-5 md:p-6 my-6">
  <ul class="grid sm:grid-cols-2 gap-x-8 gap-y-4 list-none p-0 m-0">
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">AWS account ID(s)</strong> that will accept the offer: the account that runs DocRouter, or your AWS Organizations management (payer) account. An offer can name up to 25 accounts.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Product:</strong> DocRouter Community Edition or DocRouter Delta.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Instance types and number of instances</strong> you plan to run, and in which <strong class="text-[#1a2b4c]">AWS Regions</strong>.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Term:</strong> for example 12, 24 or 36 months, or a custom length.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Payment:</strong> upfront, or in installments (for example quarterly or annually).</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">EULA:</strong> our standard terms, or your own for us to review.</p>
    </li>
    <li class="flex gap-3 sm:col-span-2">
      <svg class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Start date</strong>, and the <strong class="text-[#1a2b4c]">name and email</strong> of the person who will accept the offer.</p>
    </li>
  </ul>
</div>

## Pricing models

<div class="not-prose grid md:grid-cols-2 gap-4 my-6">
  <div class="enterprise-card enterprise-proof-card p-5 md:p-6">
    <p class="enterprise-badge mb-2">Hourly with annual</p>
    <p class="text-sm text-slate-600 m-0">A negotiated hourly price per instance type, plus an optional long-term price for each instance type for the length of the offer.</p>
  </div>
  <div class="enterprise-card enterprise-proof-card p-5 md:p-6">
    <p class="enterprise-badge mb-2">Payment schedule (installments)</p>
    <p class="text-sm text-slate-600 m-0">You pay the amounts on the dates listed in the offer, whatever your usage. The offer includes a number of instances per instance type; instances beyond those are billed at the offer's hourly price.</p>
  </div>
</div>

AWS resources (EC2, and for Delta the database) are billed by AWS as usual and are not part of the offer.

## Things to know

<div class="not-prose enterprise-card p-5 md:p-6 my-6">
  <ul class="grid sm:grid-cols-2 gap-x-8 gap-y-4 list-none p-0 m-0">
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Expiry:</strong> every offer has an expiration date, shown on the offer. After it, the offer can no longer be accepted; contact us and we will extend it or send a new one.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Instance types and Regions:</strong> an offer covers the instance types and Regions on the listing when it was created. If you need one that isn't in your offer, ask us for an updated offer.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">AWS Organizations:</strong> accepted from the management account, the offer can be shared with member accounts. Members already subscribed must also accept it to get its price. For AMI products, the license can also be shared through AWS License Manager.</p>
    </li>
    <li class="flex gap-3">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">Payer account:</strong> if you accept with a payer account that won't run DocRouter itself, don't launch the software from the confirmation page. Launch it from the account that will run it.</p>
    </li>
    <li class="flex gap-3 sm:col-span-2">
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
      <p class="text-sm text-slate-600 m-0"><strong class="text-[#1a2b4c]">When the agreement ends,</strong> you move to the public price or lose the subscription, depending on the type of agreement. Ask us about renewal before the end date.</p>
    </li>
  </ul>
</div>

## AWS documentation

<div class="not-prose grid sm:grid-cols-3 gap-3 my-6">
  <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-private-offers.html" target="_blank" rel="noopener noreferrer" class="enterprise-doc-link">
    <span class="block text-sm font-semibold text-[#1a2b4c] mb-1">Private offers in AWS Marketplace ↗</span>
    <span class="block text-xs text-slate-500">AWS Marketplace Buyer Guide</span>
  </a>
  <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/buyer-private-offers-subscribing.html" target="_blank" rel="noopener noreferrer" class="enterprise-doc-link">
    <span class="block text-sm font-semibold text-[#1a2b4c] mb-1">Viewing and subscribing to a private offer ↗</span>
    <span class="block text-xs text-slate-500">Step by step, by product type</span>
  </a>
  <a href="https://docs.aws.amazon.com/marketplace/latest/buyerguide/private-offers-page.html" target="_blank" rel="noopener noreferrer" class="enterprise-doc-link">
    <span class="block text-sm font-semibold text-[#1a2b4c] mb-1">Private offers page ↗</span>
    <span class="block text-xs text-slate-500">Where offers appear in the console</span>
  </a>
</div>

## Request a private offer

<div class="not-prose rounded-xl border border-slate-200 bg-slate-50 p-6 md:p-8 my-6 text-center">
  <p class="text-slate-600 mb-6 max-w-xl mx-auto">Tell us the product, accounts, instances and term you have in mind, and we'll send you an offer to review in your AWS account.</p>
  <div class="flex flex-col sm:flex-row gap-3 justify-center items-center">
    <a href="{{ '/contact/' | relative_url }}" class="enterprise-btn-primary inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 no-underline">Request a private offer</a>
  </div>
</div>
