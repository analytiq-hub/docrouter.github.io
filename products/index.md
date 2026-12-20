---
layout: default
title: "DocRouter Products — SaaS, AWS Marketplace, On-Premises"
permalink: /products/
description: "DocRouter comes in two editions, Community Edition (open source) and Delta, and three ways to run them: hosted SaaS, in your own AWS account from AWS Marketplace, or on-premises."
editions:
  - title: "Community Edition:"
    text: "open source ([Apache 2.0](https://github.com/analytiq-hub/doc-router)). The app and its data in one deployment, with MongoDB. It is the edition behind DocRouter SaaS, and the one the [API and SDK docs](/docs/rest-api/) describe."
  - title: "Delta:"
    text: "proprietary. PostgreSQL, documents in Amazon Simple Storage Service (Amazon S3), cases, row-level security between teams, and single sign-on through your identity provider (OpenID Connect). Its API is similar to Community Edition's, with some differences."
products:
  - name: "DocRouter SaaS"
    url: "/products/saas/"
    editions: ["Community Edition"]
    icon: globe
    summary: "Hosted by us at app.docrouter.ai. Sign up and process documents in minutes."
    rows:
      - label: "Runs"
        text: "In DocRouter's cloud"
      - label: "Billing"
        text: "Monthly plans and SPU credits; 100 free credits to start"
      - label: "Best for"
        text: "The fastest start, with no infrastructure to run"
    cta: "SaaS plans"
  - name: "DocRouter in AWS Marketplace"
    url: "/products/aws-marketplace/"
    editions: ["Community Edition", "Delta"]
    icon: cube
    summary: "Community Edition or Delta, launched in your AWS account with AWS CloudFormation."
    rows:
      - label: "Runs"
        text: "In your AWS account and Region"
      - label: "Billing"
        text: "On your AWS bill, hourly or a 12-month contract; 14-day free trial; private offers"
      - label: "Best for"
        text: "AWS customers who want data in their account and one bill"
    cta: "AWS Marketplace"
  - name: "DocRouter On-Premises"
    url: "/products/on-prem/"
    editions: ["Community Edition", "Delta"]
    icon: server
    summary: "Docker Compose or Kubernetes in your data center or any cloud, with your own LLM APIs."
    rows:
      - label: "Runs"
        text: "On your servers or in your cloud"
      - label: "Billing"
        text: "Annual license, plus professional services; contact us for pricing"
      - label: "Best for"
        text: "Your own data center, other clouds, strict compliance"
    cta: "DocRouter On-Premises"
---

<section class="enterprise-hero border-b border-slate-200/80 py-10 md:py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="enterprise-section-label mb-3">Products</p>
        <h1 class="text-4xl md:text-5xl font-bold text-[#1a2b4c] mb-4">Two editions, three ways to run them</h1>
        <p class="text-lg text-slate-600 max-w-2xl mx-auto">
            DocRouter Community Edition and DocRouter Delta: hosted by us, in your AWS account, or on your own infrastructure.
        </p>
    </div>
</section>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
    <main>
        <div class="grid md:grid-cols-3 gap-6 mb-12">
            {%- for p in page.products %}
            <a href="{{ p.url | relative_url }}" class="group enterprise-card p-6 flex flex-col no-underline transition-shadow hover:shadow-md">
                {% include icons/{{ p.icon }}.svg class="w-7 h-7 text-blue-600" stroke=1.5 %}
                <h2 class="mt-4 text-lg font-semibold text-[#1a2b4c]">{{ p.name }}</h2>
                <p class="mt-2 flex flex-wrap gap-1.5">
                    {%- for e in p.editions %}<span class="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-[#1a2b4c]">{{ e }}</span>{%- endfor %}
                </p>
                <p class="mt-3 text-sm text-slate-600">{{ p.summary }}</p>
                <dl class="mt-5 divide-y divide-slate-100 border-y border-slate-100 text-sm flex-grow">
                    {%- for r in p.rows %}
                    <div class="py-2.5">
                        <dt class="text-xs font-medium uppercase tracking-wide text-slate-400">{{ r.label }}</dt>
                        <dd class="mt-0.5 text-slate-700">{{ r.text }}</dd>
                    </div>
                    {%- endfor %}
                </dl>
                <span class="mt-5 text-sm font-medium text-blue-600 group-hover:text-blue-800">{{ p.cta }} →</span>
            </a>
            {%- endfor %}
        </div>

        <div class="max-w-4xl mx-auto mb-12">
            <h2 class="text-xl font-bold text-[#1a2b4c] mb-2">Two editions</h2>
            {% include icon-list-panel.html items=page.editions icon="none" panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]" %}
            <p class="-mt-3 text-xs text-slate-500">Community Edition is free to <a href="{{ '/docs/open-source/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">install yourself</a>, without support.</p>
        </div>

        {% include enterprise-cta.html
            title="Not sure which option fits?"
            description="Tell us about your documents, volume and compliance needs, and we'll help you choose." %}
    </main>
</div>
