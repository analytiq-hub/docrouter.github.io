# Claude Code Development Notes

This file tracks development decisions, patterns, and conventions for this Jekyll site.

## Source Code Reference

**Important:** The source code for DocRouter.AI is checked out in `../doc-router` (relative to this repository).

When creating documentation or marketing material for this site, you should browse the `../doc-router` directory to:
- Understand the project structure and architecture
- Learn about features, APIs, and capabilities
- Ensure documentation accuracy and completeness
- Reference actual code examples and implementations

This helps maintain consistency between the documentation site and the actual product.

## DocRouter Workflow Understanding

**Key Technical Insight:** Tags are required for prompts to trigger on documents. The correct onboarding workflow is:
1. Create a tag and a prompt (categorization and extraction instructions)
2. Upload documents with the tag applied
3. See automatic extraction results

This counter-intuitive but efficient flow ensures immediate results for new users.

**Email Campaign Strategy:**
- **Onboarding (Registered Users):** 3 emails over 7 days - progressive learning from setup to advanced features
- **Prospects (Non-Registered):** 2 emails max - focus on demo booking, not product education
- **Investor/Friends Newsletter:** Quarterly - relationship building and milestone updates
- **Product Updates Newsletter:** Bi-weekly/monthly - feature announcements and user education
- **Educational Series:** Monthly - build expertise and engagement

**Future Campaigns:**
- **Re-engagement:** 3 emails over 14 days - bring back inactive users (when retention becomes priority)
- **Referral Program:** 3 emails - leverage users for growth (when scale requires user acquisition)

## Include File Architecture

### Overview
The site uses a modular include file structure that separates theme-specific components from site-specific customizations.

### File Structure
```
_includes/
├── head.html           → custom-head.html
├── header.html         → custom-header.html  
└── footer.html         → custom-footer.html
```

### Theme vs. Custom Content Division

#### Theme Files (Reusable/Portable)
**`head.html`:**
- Tailwind CSS CDN and configuration
- Highlight.js syntax highlighting setup
- Responsive viewport meta tags
- Jekyll SEO and feed meta tags
- Core fonts (JetBrains Mono, Inter)
- Standard Jekyll integrations

**`header.html`:**
- Responsive navigation structure
- Mobile hamburger menu with JavaScript
- Dropdown menu functionality
- Tailwind utility classes for layout
- Navigation component architecture

**`footer.html`:**
- Responsive grid layout
- RSS feed integration
- Social media hooks
- Standard author/contact patterns

#### Custom Files (Site-Specific)
**`custom-head.html`:**
- Google Analytics (moved from head.html)
- Site-specific meta tags
- Custom favicons
- Additional tracking codes
- Site-specific fonts/styling

**`custom-header.html`:**
- Site announcements
- Additional navigation items
- Search functionality
- Custom branding elements

**`custom-footer.html`:**
- Copyright notices
- Privacy/terms links
- Newsletter signup
- Legal disclaimers
- Additional contact info

### Usage Guidelines
1. **Keep theme files portable** - Avoid site-specific content
2. **Use custom files for personalization** - Analytics, branding, site-specific features
3. **Maintain consistent patterns** - Each major section has theme + custom pair
4. **Document customizations** - Add comments explaining site-specific additions

This architecture allows for easy theme updates while preserving site customizations.
## Panel styles

Two includes render a list of labelled items as one panel: a white `enterprise-card`, two columns on
desktop, one on phones. First used on `docs/aws-marketplace-private-offers.md`.

| Include | Icons | Use for |
|---|---|---|
| `icon-list-panel.html` | Thin light-grey outlines (`text-slate-400`, stroke 1.25), no tile or background | Benefits and facts ("Why buy", "Things to know") |
| `checklist-panel.html` | A blue check on every item (`text-blue-600`, stroke 2) | What the reader must provide or do ("What we need from you") |

Not for parameters, settings or API fields: use a table or plain bullets.

Items live in the page's front matter (or `_data/`), and the page calls the include:

```yaml
things_to_know:
  - icon: clock
    title: "Expiry:"
    text: "every offer has an expiration date. [Contact us](/contact/) to extend it."
```
```liquid
{% include icon-list-panel.html items=page.things_to_know %}
{% include checklist-panel.html items=page.needs %}
```

- `title` is the bold lead-in (plain text; add the colon yourself). `text` takes Markdown; bold and links
  are styled to match. Quote both in YAML, since they often contain colons.
- With an odd number of items the last one spans both columns; pass `span_last=false` to stop that
  (for a short last item). `wide: true` makes any single item span.
- `icon` is a file name in `_includes/icons/` without `.svg`, or `none`. A misspelled name fails the
  build. All icons are shown at `/design/icons/` (an unlisted, noindex page). Icons are Heroicons
  outline; name them for the picture (`clock`), not one page's meaning (`expiry`). To add one, copy its
  path into a new file in `_includes/icons/` and add the name to the `icons:` list in `design/icons.md`.
- Keep a panel to about 4–8 items, each one or two sentences.
- `panel_class` swaps the white card for another surface. Use the tint
  `panel_class="rounded-xl border border-blue-100 bg-[#f0f7ff]"` when several panels follow each other and
  one should read differently (the pricing models on the private offers page).
- Side notes that apply to a whole panel (who bills what, exceptions) go under it as a small
  `text-xs text-slate-500` line, not as another item.

## External links

Links that leave the site open in a new tab (`target="_blank" rel="noopener noreferrer"`) and carry the
`external` icon (`{% include icons/external.svg class="w-3.5 h-3.5" %}`), never a typed `↗`.

A list of external references (e.g. "AWS documentation" on the private offers page) is a set of
reference rows between thin `slate-200` dividers: the title in navy (`text-sm font-medium`, blue on
hover), a short `text-xs text-slate-500` description, and on the right the domain in `text-xs
text-slate-400` with the icon (the domain is hidden on phones; the icon stays). Copy the markup from
`docs/aws-marketplace-private-offers.md`.

## AWS Marketplace card and chip

The two AWS Marketplace products are always shown the same way, and every instance links to the
listing (new tab). Product data (names, listing URLs, logos, badges) is in `_data/aws_marketplace.yml`;
change a URL or a badge there, once.

| Include | Looks like | Use for |
|---|---|---|
| `aws-marketplace-card.html product="ce"` (or `"delta"`) | The listing header redrawn in the site's style: square logo tile, name, "Sold by DocRouter.AI", the listing's badges, "View in AWS Marketplace" | Top of the AWS Marketplace overview (two side by side in a `grid sm:grid-cols-2 gap-4`) and of each install guide |
| `aws-marketplace-chip.html product="ce"` | A pill: product mark, short name, a mini "Deployed on AWS" badge, external icon | Inside sentences and small spaces: notes, pricing header, Support |
| `aws-marketplace-callout.html title="…" text="…"` | A light blue box: bold lead-in, a sentence, "AWS Marketplace →", and both chips on their own line | Pointing readers of a self-hosting page to AWS Marketplace (On-Prem Installation, AWS Configuration) |

- The badges copy AWS's listing labels and colors ("Deployed on AWS" `#ce567c`, "Free Trial" `#2ea597`,
  2px border, 6px corners, 12px text). Keep them in step with what the live listing shows.
- Don't recreate AWS's own logos or the orange purchase button.
- The official "Available in AWS Marketplace" logo is `aws-marketplace-logo.html` (dark by default,
  `variant="white"` on dark backgrounds; the unaltered SVGs are in `assets/images/aws-marketplace/badge/`).
  AWS's rules: at most **one AWS logo per page**, smaller and less prominent than the DocRouter logo (32px
  tall or less), never recolored, cropped or redrawn. It appears in three places: the header of
  `/products/aws-marketplace/`, the AWS Marketplace tile on the home page, and the product card of each
  install guide (`aws-marketplace-card.html ... logo=true`). On the product page it sits between the
  subtitle and the buttons and links to the seller profile (`seller_url` in `_data/aws_marketplace.yml`,
  which lists both products); on the home page the tile links to the seller profile too; in the guides it links to that guide's listing. Don't add it where the page already has one,
  to the footer, or to pages that show both cards.
- AWS's wording: software is "in AWS Marketplace" (not "on", not "the AWS Marketplace") and runs "on AWS".
  Give an AWS service its full name on first use on a page, then the short name: Amazon Elastic Compute
  Cloud (Amazon EC2), Amazon Simple Storage Service (Amazon S3), Amazon Relational Database Service
  (Amazon RDS), Amazon Virtual Private Cloud (Amazon VPC), AWS Identity and Access Management (IAM), AWS
  Key Management Service (AWS KMS), Amazon Simple Email Service (Amazon SES), AWS CloudFormation. On AWS
  Marketplace pages, don't name other cloud providers; say "other LLM providers" and link to LLM
  Configuration.
- The chip doesn't sit well among other pill-style buttons (e.g. the home page's link pills); use a plain
  link there.

## Docs tables and steps

The AWS Marketplace pages use three conventions from `assets/css/enterprise.css`; use them for other
docs pages that mix Markdown with the panels and cards above.

- **Compact type.** Wrap the page's Markdown in `<div class="docs-compact" markdown="1">` … `</div>`
  (right after the front matter, closed at the end). The docs layout is `prose-lg` (18px); this sets body
  text to 15px, `##` to 21px and `###` to 17px, in navy. Tables, and the `text-sm` text of panels, cards
  and rows inside the wrapper, are raised to 15px as well, so everything lines up; `text-xs` notes stay
  small. Blocks marked `not-prose` otherwise keep their own styles.
- **Tables.** Put `{: .minimal-table}` on the line after a Markdown table (parameter tables with a
  Default column: `{: .minimal-table .param-table}`): thin row dividers, small text, the same column
  widths in every table of a kind, and on phones each row stacks (with "Default:" before the default).
- **Numbered steps.** Write the heading without its number and give the number on the next line:
  `### Launch the stack` then `{: .step data-step="1"}`. It gets the small outline circle used in the
  private offers timeline.
- **Sub-steps:** a `####` heading inside a numbered step (15px, navy).
- **Instructions next to a screenshot:** `<div class="docs-split" markdown="1">` with two
  `<div markdown="1">` children, the text first and the image second. The image gets `{: .docs-shot}` (thin
  border, no shadow); a caption under it is `<p class="docs-caption">`. Two columns from tablet width up,
  stacked on phones. For a small image (the Flows canvas on Quick Start); full app screenshots go full width.
- **App screenshots with pointers:** a numbered step's actions as a lettered list,
  `{: .substeps data-step="1"}` after it (circles 1a, 1b, …), then the screenshot full width with
  `{: .docs-shot}`. The screenshot carries the same circles, next to the controls, drawn by a script in
  `_demos/<name>/` (Playwright against a running app, a demo user and organization, WebP at 2x, the app
  window 1100px wide so it shows at 768px). Never draw arrows or labels on images by hand. Keep a script's
  pointers and the page's lists in step. First used on Quick Start (`_demos/quick-start-2026/`): the steps
  are in `steps.cjs`, shared by the screenshots (`screenshots.cjs`) and the tutorial video
  (`record-video.cjs`). Screenshots for other pages (REST API, Configuration Agent, the home page widget)
  are in `_demos/app-screenshots/`.

## Videos

Demos and tutorials are recorded by scripts in `_demos/<collection>/` (unpublished; each has a README; the
tutorials share the recorder, helpers and cards in `_demos/tutorial-kit/`) and
served from `https://media.docrouter.ai/<type>/<collection>/` (S3 bucket `analytiq-media-890742589311` in the
code account, AWS profile `analytiq-code-admin`): `demos/` for product demos, `tutorials/` for how-tos.

- Title and end cards and the poster use the series design: the navy background with the "docrouter"
  pattern (`_brand/demo-poster/background.png`), the white logo, an orange label, Inter. Posters come from
  `_brand/demo-poster/build-demo-poster.py`.
- Upload with `--cache-control "public, max-age=31536000, immutable"` and never overwrite a file: a new cut
  is `-v2`, and the pages that embed it change.
- Embed with a plain `<video controls playsinline preload="metadata" poster="…">`, not YouTube. Don't commit
  the MP4s (each demo's `out/` is git-ignored).
- **Link rows:** `{% include link-rows.html items=page.learn_more %}` for "Learn more", "Related",
  integrations and downloads. Each item has `title`, `url` and an optional `text`. External URLs get the
  domain and the external icon; `label: "PDF"` replaces the arrow; `download: true` adds the download
  attribute.
- **Diagrams:** draw them in HTML, not as images: `_includes/diagrams/` (first: the two on How It Works).
  White card, thin slate borders, navy titles, blue-600 outline icons, slate arrows
  (`diagrams/arrow.html`, right on desktop and down on phones), the tinted surface for DocRouter itself,
  dashed borders for optional or side steps. No emoji or extra colors. Text stays sharp and the layout
  stacks on phones. Alternate the weight of blocks down the page, without dark panels: a tinted block (the
  light blue `#f0f7ff`, as in `how-it-works-overview.html`, where every box is white with dark text and
  DocRouter differs only slightly: a faint blue background and border and the company logo) next to a
  white one (as in `docrouter-workflow.html`: left to right, quiet slate-50 tiles for the sources and
  destinations, top-aligned, and the tinted DocRouter band with its stages on a connecting line). Flows
  read left to right on desktop. Each diagram has its own `##` heading. Not two tinted blocks in a row.
- **Pages in this style:** the four AWS Marketplace pages, Quick Start, How It Works (including its diagrams), Platform, On-Prem Installation, Docker Compose Install, Kubernetes Install, the LLM, AWS, GCP and Azure configuration guides, the core concepts (Tags, Prompts, Schemas, Configuration Agent, Knowledge Bases, Knowledge Base Chat), the APIs and SDKs (Webhooks, REST API, Python SDK, TypeScript SDK), and the integrations (Integrations, MCP, Claude Code, Cursor, GitHub Copilot, DocRouter Flows, Workflow Platforms, n8n, Power Automate, Temporal), plus the docs landing page, Architecture, Open Source and Video Tutorials. API examples use the base URL `https://app.docrouter.ai/fastapi`. Concept pages follow one pattern: intro, numbered "Get started" steps, an icon panel of what it does, a "Managing" task table, a best-practices checklist panel, then link rows; no banner or bottom CTA. A guide whose steps are `##` sections can number them too (`{: .step data-step="1"}` works on `##` and `###`). No
  emoji, shadows, gradients or extra accent colors; outline icons from `_includes/icons/`.

## Products menu and pages

DocRouter is sold three ways, always listed in this order: **DocRouter SaaS**, **DocRouter on AWS
Marketplace**, **DocRouter On-Premises**. The order holds everywhere: the Products menu, the `/products/` comparison, the
"Other ways to run DocRouter" rows (`_includes/products-other.html`, data in `_data/products.yml`) at the
end of each product page, the footer and the home page's "Deploy your way". Product pages have no tabs:
the Products menu, the "Products /" label above each heading (links to `/products/`) and those rows are
the navigation.

- Pages: `products/index.md` (`/products/`, "Compare options"), `products/saas.md`,
  `products/aws-marketplace.md`, `products/on-prem.md`. There is no `/pricing/` section any more.
- The AWS Marketplace product page shows no prices: it describes how billing works and links to the
  listings. Install details stay in the docs (`/docs/aws-marketplace*`).
- Two editions: **Community Edition** (open source; the edition behind DocRouter SaaS) and **Delta**
  (proprietary). SaaS offers Community Edition only; AWS Marketplace and On-Premises offer both. Each card
  on `/products/` lists its editions. The API and SDK docs describe Community Edition: those pages start
  with `{% include edition-note.html %}`, which says Delta's API is similar with some
  differences.
- No prices for On-Premises or AWS Marketplace: "Contact us" (On-Premises) or the listings (AWS
  Marketplace). Only DocRouter SaaS shows prices.
- Write "SaaS", never "SAAS".
- Menu items can carry a `description:` (a grey line under the title) and `divider: true`; both come from the
  theme (analytiq-pages-theme v1.0.7 and later), so the site needs no menu overrides. Fix menu styling in the
  theme, not with a copy in `_includes/`.
