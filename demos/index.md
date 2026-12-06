---
layout: default
title: "Product Demos"
permalink: /demos/
description: "Short videos of DocRouter at work, recorded on live instances with synthetic documents: insurance documents end to end, and OCR plugins that run in your own AWS account."
image: https://media.docrouter.ai/demos/datos-2026/poster-v3.jpg
---

{% comment %}
One entry per demo. Each demo page lives in demos/<slug>.md;
its sources are in _demos/ and its media on media.docrouter.ai/demos/.
{% endcomment %}

<section class="enterprise-hero border-b border-slate-200/80 py-10 md:py-14">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="enterprise-section-label mb-3">Product demos</p>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2b4c] mb-4 leading-tight">
            Watch DocRouter work
        </h1>
        <p class="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Short videos recorded on live DocRouter instances with synthetic documents. Each one is split
            into chapters, so you can skip to the part you care about.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center">
            <a href="{{ site.calendly_url }}"
               target="_blank"
               rel="noopener noreferrer"
               class="enterprise-btn-primary inline-flex items-center justify-center px-7 py-3.5 rounded-lg font-semibold text-base transition-colors duration-200 no-underline">
                Book a live demo
            </a>
            <a href="/contact/"
               class="enterprise-btn-secondary inline-flex items-center justify-center px-7 py-3.5 rounded-lg font-semibold text-base transition-colors duration-200 no-underline">
                Contact us
            </a>
        </div>
    </div>
</section>

<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <main>
        <ul class="demo-list grid gap-6 md:grid-cols-2 list-none p-0 m-0">
            <li>
                <a href="/demos/insurance/" class="demo-card no-underline">
                    <img src="https://media.docrouter.ai/demos/datos-2026/poster-v3.jpg"
                         alt="An AI index for the document store"
                         width="1920" height="1080" loading="lazy">
                    <span class="demo-card-body">
                        <span class="demo-card-meta">3:40 · November 2026</span>
                        <span class="demo-card-title">Insurance documents, end to end</span>
                        <span class="demo-card-desc">Claim files, policy packets and a mixed pre-op packet. An agent builds an
                            extraction pipeline, tags trigger the work, answers cite the policy, and a mixed packet is
                            split by patient with a human-review flag.</span>
                    </span>
                </a>
            </li>
            <li>
                <a href="/demos/ocr-plugins/" class="demo-card no-underline">
                    <img src="https://media.docrouter.ai/demos/ocr-plugins-2026/poster-v1.jpg"
                         alt="OCR plugins: your engine, in your AWS account"
                         width="1920" height="1080" loading="lazy">
                    <span class="demo-card-body">
                        <span class="demo-card-meta">2:26 · December 2026</span>
                        <span class="demo-card-title">OCR plugins</span>
                        <span class="demo-card-desc">One scanned repair estimate read by Textract, Tesseract, PaddleOCR and Docling.
                            Rules choose the engine by tag, the prompts downstream stay the same, and the plugins
                            run as Lambda functions in your own AWS account.</span>
                    </span>
                </a>
            </li>
        </ul>
    </main>
</div>

<style>
    .demo-card {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        border-radius: 0.75rem;
        background: #fff;
        transition: border-color 0.15s, box-shadow 0.15s;
    }
    .demo-card:hover,
    .demo-card:focus-visible {
        border-color: #93c5fd;
        box-shadow: 0 8px 24px -10px rgba(37, 99, 235, 0.4);
        outline: none;
    }
    .demo-card img {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }
    .demo-card-body {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
        padding: 1.125rem 1.25rem 1.375rem;
    }
    .demo-card-meta {
        font: 600 0.8125rem/1.4 "JetBrains Mono", ui-monospace, monospace;
        color: #2563eb;
    }
    .demo-card-title {
        font-size: 1.25rem;
        font-weight: 700;
        color: #1a2b4c;
    }
    .demo-card-desc {
        font-size: 0.9375rem;
        line-height: 1.5;
        color: #475569;
    }
</style>
