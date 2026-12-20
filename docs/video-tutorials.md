---
layout: docs
title: "Video Tutorials"
permalink: /docs/video-tutorials/
description: "Watch five short videos to configure DocRouter: upload documents, set up tags and prompts, use the Configuration Agent, and automate with workflows and Flows."
videos:
  - mp4: "https://media.docrouter.ai/tutorials/quick-start-2026/docrouter-quick-start-2026-v1.mp4"
    poster: "https://media.docrouter.ai/tutorials/quick-start-2026/poster-v1.jpg"
    title: "Quick Start: your first extraction"
    text: "Create a tag, a schema and a prompt, upload a document with the tag, and see the extracted data."
    guides: [["Quick Start", "/docs/quick-start/"]]
  - id: 2d1Jc1O40rg
    title: "Configure document processing"
    text: "Set up tags, prompts and schemas, so each document type gets the right extraction instructions and structured output."
    guides: [["Tags", "/docs/tags/"], ["Prompts", "/docs/prompts/"], ["Schemas", "/docs/schemas/"]]
  - mp4: "https://media.docrouter.ai/tutorials/configuration-agent-2026/docrouter-configuration-agent-2026-v1.mp4"
    poster: "https://media.docrouter.ai/tutorials/configuration-agent-2026/poster-v1.jpg"
    title: "Use the Configuration Agent"
    text: "Describe what to extract; the agent writes the schema, prompt and tags, runs the extraction and revises it, with your approval."
    guides: [["Configuration Agent", "/docs/configuration-agent/"]]
  - id: TgImp5atXYY
    title: "Process large documents with workflows"
    text: "Automate high-volume and multi-step processing with n8n, Power Automate, Temporal and the REST API."
    guides: [["Workflow Platforms", "/docs/workflow-platforms/"]]
  - mp4: "https://media.docrouter.ai/tutorials/flows-2026/docrouter-flows-2026-v1.mp4"
    poster: "https://media.docrouter.ai/tutorials/flows-2026/poster-v1.jpg"
    title: "Configure Flows"
    text: "Build a flow that runs a prompt on every page of each upload: a document trigger, split, OCR and LLM, then follow a run."
    guides: [["DocRouter Flows", "/docs/flows/"]]
next_steps:
  - { title: "Quick Start", url: "/docs/quick-start/", text: "The written walkthrough, with sample files" }
  - { title: "How It Works", url: "/docs/how-it-works/", text: "The pipeline at a glance" }
  - { title: "DocRouter app", url: "https://app.docrouter.ai", text: "Try it in your account" }
---

<div class="docs-compact" markdown="1">

Learn DocRouter in five short videos. Watch them in order, or jump to the topic you need; each one links to the matching written guide.

## Full playlist

<div class="not-prose aspect-video rounded-xl overflow-hidden border border-slate-200 bg-white my-4">
  <iframe class="w-full h-full" src="https://www.youtube.com/embed/videoseries?list=PLVVmBBkImic8" title="DocRouter configuration video playlist" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<p class="not-prose text-sm"><a href="https://www.youtube.com/playlist?list=PLVVmBBkImic8" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-medium text-blue-600 hover:text-blue-800 no-underline">Open the playlist on YouTube {% include icons/external.svg class="w-3.5 h-3.5" %}</a></p>

## Watch in order

{% for v in page.videos %}
### {{ v.title }}
{: .step data-step="{{ forloop.index }}" #video-{{ forloop.index }}}

{{ v.text }}

{% if v.mp4 %}
<div class="not-prose aspect-video rounded-lg overflow-hidden border border-slate-200 bg-[#1a2b4c] my-4">
  <video class="w-full h-full" controls playsinline preload="metadata" poster="{{ v.poster }}"><source src="{{ v.mp4 }}" type="video/mp4"></video>
</div>
{% else %}
<div class="not-prose aspect-video rounded-lg overflow-hidden border border-slate-200 bg-white my-4">
  <iframe class="w-full h-full" src="https://www.youtube.com/embed/{{ v.id }}" title="DocRouter: {{ v.title }}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
{% endif %}

<p class="not-prose -mt-1 mb-10 text-xs text-slate-500">{% if v.guides.size > 1 %}Related guides:{% else %}Related guide:{% endif %} {% for g in v.guides %}<a href="{{ g[1] | relative_url }}" class="font-medium text-blue-600 hover:text-blue-800 no-underline">{{ g[0] }}</a>{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
{% endfor %}

## Next steps

{% include link-rows.html items=page.next_steps %}

</div>
