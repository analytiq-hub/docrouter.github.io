---
layout: docs
title: "Video Tutorials"
permalink: /docs/video-tutorials/
description: "Watch four short videos to configure DocRouter: your first extraction with a tag, a schema and a prompt, the Configuration Agent, Flows, and large documents."
videos:
  - mp4: "https://media.docrouter.ai/tutorials/quick-start-2026/docrouter-quick-start-2026-v1.mp4"
    poster: "https://media.docrouter.ai/tutorials/quick-start-2026/poster-v1.jpg"
    title: "Quick Start: your first extraction"
    text: "Create a tag, a schema and a prompt, upload a document with the tag, and see the extracted data."
    guides: [["Quick Start", "/docs/quick-start/"], ["Tags", "/docs/tags/"], ["Schemas", "/docs/schemas/"], ["Prompts", "/docs/prompts/"]]
  - mp4: "https://media.docrouter.ai/tutorials/configuration-agent-2026/docrouter-configuration-agent-2026-v1.mp4"
    poster: "https://media.docrouter.ai/tutorials/configuration-agent-2026/poster-v1.jpg"
    title: "Use the Configuration Agent"
    text: "Describe what to extract; the agent writes the schema, prompt and tags, runs the extraction and revises it, with your approval."
    guides: [["Configuration Agent", "/docs/configuration-agent/"]]
  - mp4: "https://media.docrouter.ai/tutorials/flows-2026/docrouter-flows-2026-v1.mp4"
    poster: "https://media.docrouter.ai/tutorials/flows-2026/poster-v1.jpg"
    title: "Configure Flows"
    text: "Build a flow that runs a prompt on every page of each upload: a document trigger, split, OCR and LLM, then follow a run."
    guides: [["DocRouter Flows", "/docs/flows/"]]
  - mp4: "https://media.docrouter.ai/tutorials/large-documents-2026/docrouter-large-documents-2026-v1.mp4"
    poster: "https://media.docrouter.ai/tutorials/large-documents-2026/poster-v1.jpg"
    title: "Process large documents with Flows"
    text: "A 13-page packet with several patients: a flow splits it into pages, reads and classifies each one, and groups the pages by patient."
    guides: [["DocRouter Flows", "/docs/flows/#recipe-large-documents"]]
earlier:
  - { title: "Earlier video playlist", url: "https://www.youtube.com/playlist?list=PLVVmBBkImic8", text: "On YouTube, recorded on an earlier version of the DocRouter Community Edition UI" }
next_steps:
  - { title: "Quick Start", url: "/docs/quick-start/", text: "The written walkthrough, with sample files" }
  - { title: "How It Works", url: "/docs/how-it-works/", text: "The pipeline at a glance" }
  - { title: "DocRouter app", url: "https://app.docrouter.ai", text: "Try it in your account" }
---

<div class="docs-compact" markdown="1">

Learn DocRouter in four short videos. Watch them in order, or jump to the topic you need; each one links to the matching written guide.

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

## Earlier videos

The first series of tutorials is still on YouTube. It shows an earlier version of the DocRouter Community Edition UI, so some screens and button names differ from the app today.

{% include link-rows.html items=page.earlier %}

</div>
