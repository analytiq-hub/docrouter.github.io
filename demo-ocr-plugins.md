---
layout: default
title: "OCR Plugins Demo"
permalink: /demo/ocr-plugins/
description: "Watch DocRouter read a scanned repair estimate with four OCR engines (Textract, Tesseract, PaddleOCR and Docling), route documents to an engine by tag, and run plugins as Lambda functions in your own AWS account."
image: https://media.docrouter.ai/demos/ocr-plugins-2026/poster-v1.jpg
---

{% assign video_base = "https://media.docrouter.ai/demos/ocr-plugins-2026" %}

<section class="enterprise-hero border-b border-slate-200/80 py-10 md:py-14">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="enterprise-section-label mb-3">Product demo · 2:26</p>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a2b4c] mb-4 leading-tight">
            OCR plugins: your engine, in your AWS account
        </h1>
        <p class="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            One crooked, scanned repair estimate, read by four engines. Rules pick the engine by tag,
            and the prompts downstream stay the same.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center">
            <a href="{{ site.calendly_url }}"
               target="_blank"
               rel="noopener noreferrer"
               class="enterprise-btn-primary inline-flex items-center justify-center px-7 py-3.5 rounded-lg font-semibold text-base transition-colors duration-200 no-underline">
                Book a live demo
            </a>
            <a href="/demo/"
               class="enterprise-btn-secondary inline-flex items-center justify-center px-7 py-3.5 rounded-lg font-semibold text-base transition-colors duration-200 no-underline">
                Watch the main demo
            </a>
        </div>
    </div>
</section>

<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
    <main>
        <section class="mb-10 md:mb-14">
            <div class="demo-video-frame">
                <video id="demo-video"
                       controls
                       playsinline
                       preload="metadata"
                       poster="{{ video_base }}/poster-v1.jpg">
                    <source src="{{ video_base }}/docrouter-ocr-plugins-2026-v1.mp4" type="video/mp4">
                    Your browser can't play this video.
                    <a href="{{ video_base }}/docrouter-ocr-plugins-2026-v1.mp4">Download it (MP4, 12 MB)</a>.
                </video>
                <div class="demo-kiosk-hint" aria-hidden="true">
                    Space play/pause · R restart · L loop · F full screen · Esc exit
                </div>
            </div>
            <div class="demo-controls">
                <button type="button" id="demo-loop" aria-pressed="false">Loop</button>
                <button type="button" id="demo-restart">Restart</button>
                <button type="button" id="demo-kiosk-btn">Trade-show mode</button>
            </div>
            <p class="text-sm text-slate-500 mt-3 text-center">
                Recorded on a live DocRouter Enterprise instance with synthetic documents. Waits for OCR and
                GPU start-up are sped up.
            </p>
        </section>

        <section class="mb-10 md:mb-14">
            <h2 class="text-2xl font-bold text-[#1a2b4c] mb-2">Jump to a chapter</h2>
            <p class="text-slate-600 mb-6">Each chapter stands on its own.</p>
            <ol class="demo-chapters grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
                <li><button type="button" data-t="6">
                    <span class="demo-chapter-time">0:06</span>
                    <span class="demo-chapter-title">The hard document</span>
                    <span class="demo-chapter-desc">A scanned, slightly crooked repair estimate with six pages of tables.</span>
                </button></li>
                <li><button type="button" data-t="18">
                    <span class="demo-chapter-time">0:18</span>
                    <span class="demo-chapter-title">Engines in one place</span>
                    <span class="demo-chapter-desc">The site admin sees every engine: Textract built in; Tesseract, PaddleOCR and Docling as plugins.</span>
                </button></li>
                <li><button type="button" data-t="34.3">
                    <span class="demo-chapter-time">0:34</span>
                    <span class="demo-chapter-title">The team chooses</span>
                    <span class="demo-chapter-desc">Each team enables its engines and settings, and rules route each document by its tag.</span>
                </button></li>
                <li><button type="button" data-t="51.6">
                    <span class="demo-chapter-time">0:51</span>
                    <span class="demo-chapter-title">Same scan, four engines</span>
                    <span class="demo-chapter-desc">Words, lines and boxes from Textract, Tesseract and PaddleOCR; Docling returns the line items as a table.</span>
                </button></li>
                <li><button type="button" data-t="85.7">
                    <span class="demo-chapter-time">1:25</span>
                    <span class="demo-chapter-title">Nothing downstream changes</span>
                    <span class="demo-chapter-desc">A tagged estimate goes to Docling, and the same prompt and schema extract it.</span>
                </button></li>
                <li><button type="button" data-t="108.3">
                    <span class="demo-chapter-time">1:48</span>
                    <span class="demo-chapter-title">Bring your own engine</span>
                    <span class="demo-chapter-desc">A plugin is a Lambda function in your account, on CPU or on GPUs that scale to zero, registered by its ARN.</span>
                </button></li>
            </ol>
        </section>

        {% include enterprise-cta.html
            title="Try your engines on your documents"
            description="Book a live demo and we'll show how OCR plugins run in your AWS account, and which engine reads your documents best." %}
    </main>
</div>

{% include demo-player.html %}
