---
layout: default
title: "DocRouter in AWS Marketplace — AI Document Processing in Your AWS Account"
permalink: /products/aws-marketplace/
description: "DocRouter Community Edition and DocRouter Delta in AWS Marketplace: run DocRouter in your own AWS account, billed through your AWS bill, with a 14-day free trial and private offers."
choose:
  - title: "Community Edition:"
    text: "open source, the same software as DocRouter SaaS. One Amazon Elastic Compute Cloud (Amazon EC2) instance holds the app and the data. For an evaluation, a team or a department."
  - title: "Delta:"
    text: "proprietary. A managed PostgreSQL database in Amazon Aurora or Amazon Relational Database Service (Amazon RDS), documents in Amazon Simple Storage Service (Amazon S3), cases, row-level security between teams and single sign-on (OpenID Connect)."
buying:
  - icon: card
    title: "On your AWS bill:"
    text: "an hourly software fee per instance type, or a 12-month contract, plus the AWS resources you run."
  - icon: clock
    title: "14-day free trial:"
    text: "of the software fee, on both products."
  - icon: tag
    title: "Private offers:"
    text: "a negotiated price, term or payment schedule for your account. [How it works](/docs/aws-marketplace-private-offers/)"
  - icon: shield
    title: "Your account, your data:"
    text: "documents and extracted data stay in your AWS account and Region."
---

<section class="enterprise-hero border-b border-slate-200/80 py-10 md:py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="enterprise-section-label mb-3"><a href="{{ '/products/' | relative_url }}" class="text-inherit no-underline hover:text-blue-800">Products</a> <span class="text-slate-300">/</span> <span class="text-slate-500">AWS Marketplace</span></p>
        <h1 class="text-4xl md:text-5xl font-bold text-[#1a2b4c] mb-4">DocRouter in AWS Marketplace</h1>
        <p class="text-lg text-slate-600 max-w-2xl mx-auto">
            Launch DocRouter in your own AWS account with one AWS CloudFormation stack. The software fee appears on your AWS bill, and can count toward your AWS spend commitments.
        </p>
        <div class="mt-5 flex justify-center">{% include aws-marketplace-logo.html class="h-7 w-auto" url=site.data.aws_marketplace.seller_url %}</div>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="{{ '/docs/aws-marketplace/' | relative_url }}" class="enterprise-btn-primary inline-flex items-center px-5 py-2.5 rounded-lg font-medium no-underline">Installation guides</a>
            <a href="{{ '/docs/aws-marketplace-private-offers/' | relative_url }}" class="inline-flex items-center px-5 py-2.5 rounded-lg font-medium no-underline border border-slate-300 text-[#1a2b4c] hover:border-slate-400 bg-white">Private offers</a>
        </div>
    </div>
</section>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
    <main>
        <div class="max-w-4xl mx-auto">
            <div class="grid sm:grid-cols-2 gap-4 mb-4">
                {% include aws-marketplace-card.html product="ce" %}
                {% include aws-marketplace-card.html product="delta" %}
            </div>

            {% include icon-list-panel.html items=page.choose icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}

            <h2 class="text-xl font-bold text-[#1a2b4c] mt-12 mb-2">How you buy</h2>
            {% include icon-list-panel.html items=page.buying %}
            <p class="-mt-3 mb-6 text-xs text-slate-500">Prices are on each listing. Amazon Textract, Amazon Bedrock and the other AWS services DocRouter calls are billed by AWS.</p>

            <h2 class="text-xl font-bold text-[#1a2b4c] mt-12 mb-2">Get started</h2>
            <div class="my-4 divide-y divide-slate-200 border-y border-slate-200 mb-12">
              <a href="{{ '/docs/aws-marketplace-community-edition/' | relative_url }}" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
                <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Install Community Edition</span>
                <span class="text-xs text-slate-500">Subscribe, fill in the parameters, sign in</span>
                <span class="ml-auto text-sm text-slate-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">→</span>
              </a>
              <a href="{{ '/docs/aws-marketplace-delta/' | relative_url }}" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
                <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Install DocRouter Delta</span>
                <span class="text-xs text-slate-500">A new database or your existing Aurora or Amazon RDS for PostgreSQL</span>
                <span class="ml-auto text-sm text-slate-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">→</span>
              </a>
              <a href="{{ '/docs/aws-marketplace/' | relative_url }}" class="group flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-3 no-underline">
                <span class="text-sm font-medium text-[#1a2b4c] group-hover:text-blue-600 transition-colors">Compare the two products</span>
                <span class="text-xs text-slate-500">Data, database, upgrades, backups, instance types, Regions</span>
                <span class="ml-auto text-sm text-slate-400 group-hover:text-blue-600 transition-colors" aria-hidden="true">→</span>
              </a>
            </div>
        </div>

        {% include products-other.html current="aws-marketplace" %}

        {% include enterprise-cta.html
            title="Questions about AWS Marketplace?"
            description="Talk to us about which product fits, a private offer, or deploying in your AWS account." %}
    </main>
</div>
