---
layout: default
title: "DocRouter On-Premises — Self-Hosted AI Document Processing"
permalink: /products/on-prem/
description: "DocRouter On-Premises: run DocRouter Community Edition or DocRouter Delta in your own data center or cloud, with your own LLM APIs. Annual licenses and professional services."
---

<section class="enterprise-hero border-b border-slate-200/80 py-10 md:py-14">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="enterprise-section-label mb-3"><a href="{{ '/products/' | relative_url }}" class="text-inherit no-underline hover:text-blue-800">Products</a> <span class="text-slate-300">/</span> <span class="text-slate-500">On-Premises</span></p>
        <h1 class="text-4xl md:text-5xl font-bold text-[#1a2b4c] mb-4">DocRouter On&#8209;Premises</h1>
        <p class="text-lg text-slate-600 max-w-2xl mx-auto">
            Run DocRouter Community Edition or DocRouter Delta in your own data center or cloud, with Docker Compose or Kubernetes and your own LLM APIs.
        </p>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="{{ '/docs/on-prem-installation/' | relative_url }}" class="enterprise-btn-primary inline-flex items-center px-5 py-2.5 rounded-lg font-medium no-underline">Installation guide</a>
            <a href="{{ '/contact/' | relative_url }}" class="inline-flex items-center px-5 py-2.5 rounded-lg font-medium no-underline border border-slate-300 text-[#1a2b4c] hover:border-slate-400 bg-white">Contact us</a>
        </div>
        <p class="mt-5 text-sm text-slate-500">
            Community Edition is open source (Apache 2.0): you can also <a href="{{ '/docs/open-source/' | relative_url }}" class="text-blue-600 hover:text-blue-800 no-underline font-medium">install it yourself</a> for free, without support.
        </p>
    </div>
</section>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
    <main>
        <section class="mb-12">
            <div class="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {% capture ce_features %}
                {% include pricing-feature.html text="Open source (Apache 2.0)" %}
                {% include pricing-feature.html text="Docker Compose or Kubernetes" %}
                {% include pricing-feature.html text="MongoDB and your own LLM APIs" %}
                {% include pricing-feature.html text="The same software as DocRouter SaaS" %}
                {% include pricing-feature.html text="Upgrades and technical support" %}
                {% endcapture %}
                {% include pricing-plan-card.html
                    name="Community Edition"
                    price_label="Contact us for pricing"
                    features=ce_features
                    button_label="Contact us"
                    button_url="/contact/" %}

                {% capture delta_features %}
                {% include pricing-feature.html text="PostgreSQL, documents in Amazon Simple Storage Service (Amazon S3)" %}
                {% include pricing-feature.html text="Cases and row-level security between teams" %}
                {% include pricing-feature.html text="Single sign-on (OpenID Connect)" %}
                {% include pricing-feature.html text="Docker Compose or Kubernetes (Helm)" %}
                {% include pricing-feature.html text="Upgrades and technical support" %}
                {% endcapture %}
                {% include pricing-plan-card.html
                    name="Delta"
                    price_label="Contact us for pricing"
                    features=delta_features
                    button_label="Contact us"
                    button_url="/contact/" %}
            </div>
        </section>

        <section class="grid md:grid-cols-2 gap-6 mb-12">
            <div class="enterprise-card p-6 md:p-8">
                <h2 class="text-lg font-semibold text-[#1a2b4c] mb-4">Professional services</h2>
                <ul class="text-slate-600 text-sm space-y-2 list-disc list-inside">
                    <li>Configuration</li>
                    <li>Dataset evaluation</li>
                    <li>Dataset tuning</li>
                    <li>Custom integration architecture design</li>
                    <li>End-to-end implementation and deployment</li>
                    <li>Team training and knowledge transfer</li>
                </ul>
            </div>
            <div class="enterprise-card p-6 md:p-8">
                <h2 class="text-lg font-semibold text-[#1a2b4c] mb-4">System requirements</h2>
                <ul class="text-slate-600 text-sm space-y-2 list-disc list-inside">
                    <li>DocRouter runs on customer's cloud infrastructure</li>
                    <li>DocRouter uses customer's AI licensing</li>
                </ul>
            </div>
        </section>

        {% include products-other.html current="on-prem" %}

        {% include enterprise-cta.html
            title="Not sure which plan is right for you?"
            description="Schedule a demo to discuss which edition fits, volume requirements, pricing and professional services." %}
    </main>
</div>
