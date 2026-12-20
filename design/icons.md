---
layout: default
title: "Icon library"
permalink: /design/icons/
description: "Internal reference: the outline icons available to icon-list-panel.html and checklist-panel.html."
sitemap: false
noindex: true
# Every file in _includes/icons/, without .svg. Add a name here when you add an icon.
icons: [archive, building, card, check, clock, cube, database, document, dot, envelope, external, globe, key, link, lock, printer, refresh, scale, server, shield, sparkles, table, tag, trend, upload, user]
demo_icon_list:
  - icon: clock
    title: "Icon list panel:"
    text: "thin grey outline icons, for benefits and facts."
  - icon: globe
    title: "Odd count:"
    text: "the last item spans both columns, unless the include gets `span_last=false`."
  - icon: tag
    title: "One item wide:"
    text: "`wide: true` on an item makes it span both columns."
demo_checklist:
  - title: "Checklist panel:"
    text: "a blue check on every item, for what the reader must provide or do."
  - title: "Markdown in text:"
    text: "**bold** and [links](/docs/aws-marketplace/) are styled to match."
---

{%- comment -%}
  Internal reference page, not linked from the site (noindex, not in the sitemap). Shows every icon in
  _includes/icons/ so authors can pick one by name, and both panel includes.
{%- endcomment -%}

<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
  <p class="enterprise-section-label mb-3">Design</p>
  <h1 class="text-3xl md:text-4xl font-bold text-[#1a2b4c] mb-4">Icon library</h1>
  <p class="text-slate-600 max-w-2xl mb-2">
    The outline icons for <code>icon-list-panel.html</code> and <code>checklist-panel.html</code>. Use the name as an item's <code>icon:</code>.
    Names describe the picture, not a page's meaning, so one icon can serve several concepts.
  </p>
  <p class="text-slate-600 max-w-2xl mb-10">
    To add one, copy a <a href="https://heroicons.com/outline" class="text-blue-600 hover:text-blue-800 no-underline font-medium">Heroicons outline</a> path into <code>_includes/icons/&lt;name&gt;.svg</code> (same format as the others) and add the name to <code>icons:</code> in this page's front matter. Rules: CLAUDE.md, "Panel styles".
  </p>

  <h2 class="text-lg font-semibold text-[#1a2b4c] mb-4">Muted, as in the icon list panel</h2>
  <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-10">
    {%- for n in page.icons %}
    <div class="enterprise-card p-4 flex flex-col items-center gap-2">
      {% include icons/{{ n }}.svg class="w-6 h-6 text-slate-400" stroke=1.25 %}
      <code class="text-xs text-slate-600">{{ n }}</code>
    </div>
    {%- endfor %}
  </div>

  <h2 class="text-lg font-semibold text-[#1a2b4c] mb-4">Accent, as in the checklist panel</h2>
  <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-10">
    {%- for n in page.icons %}
    <div class="enterprise-card p-4 flex flex-col items-center gap-2">
      {% include icons/{{ n }}.svg class="w-6 h-6 text-blue-600" stroke=2 %}
      <code class="text-xs text-slate-600">{{ n }}</code>
    </div>
    {%- endfor %}
  </div>

  <h2 class="text-lg font-semibold text-[#1a2b4c] mb-2">The panels</h2>
  <div class="max-w-3xl">
    {% include icon-list-panel.html items=page.demo_icon_list %}
    {% include checklist-panel.html items=page.demo_checklist %}
  </div>
</div>
