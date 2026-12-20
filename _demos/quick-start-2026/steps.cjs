// The Quick Start, step by step: the single description of what the screenshot script (quick-start.cjs)
// and the video script (quick-start-video.cjs) do in the app. Each action carries the guide's sub-step label
// (1a, 1b, ...) and a caption; keep both in step with the lettered lists in docs/quick-start.md.
//
// `d` is a director: the screenshot script performs the actions quickly and captures each step with its
// circles; the video script moves a visible cursor, types, shows the circle and the caption, and pauses.
//
//   d.step(n, title)                       start a numbered step
//   d.act({ label, text, at, do, side, inShot, before })
//       at:     a locator; do: 'click' | { type } | { paste } | { check: true } | { pick: option label } | { files }
//       side:   where the circle goes (right, left, top, bottom, inside)
//       inShot: false to leave the circle out of the screenshot (the control is gone by then)
//       before: run just before the action (the step's screenshot, taken before its last click)
//   d.mark({ label, at, side })            a circle in the screenshot only, with no action
//   d.note(text)                           a caption without a sub-step (video only)
//   d.shot(name)                           the step's screenshot (screenshot script) or a pause (video)
//   d.done(check, message)                 after a save: fail with `message` unless check(count) is true
//   d.during(name, fn)                     run fn as a named stretch (the video speeds up "wait")
//   d.live()                               show the page's latest state (video: reload; screenshots: nothing)
//   d.tall(height) / d.tall(null)          a taller window for one screenshot (screenshot script only)

const fs = require('fs');
const path = require('path');
const { FILES, waitForExtraction } = require('../tutorial-kit/lib.cjs');

const TAG = 'insurance_application';
const TAG_DESCRIPTION = 'ACORD insurance application forms';
const NAME = 'ACORD clearance search'; // the schema and the prompt
const MODEL = process.env.DOCROUTER_MODEL || 'gemini/gemini-3.1-flash-lite';
const SAMPLE_PDF = path.join(FILES, 'Acord80_Homeowners_App.pdf');
const SAMPLE_PROMPT = path.join(FILES, 'acord_clearance_search_prompt.txt');
const SAMPLE_SCHEMA = path.join(FILES, 'acord_clearance_search_schema.json');

async function quickStart(d) {
  const page = d.page;
  // By CSS, not role: an open dialog hides the rest of the page from role queries.
  const sidebar = (name) => page.locator('nav a').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });
  const option = async (select, prefix) => {
    const label = (await select.locator('option').allTextContents()).find((t) => t.startsWith(prefix));
    if (!label) throw new Error(`No option starting with "${prefix}"`);
    return label;
  };

  await d.step(1, 'Create a tag');
  await d.act({ label: '1a', text: 'Go to Tags in the sidebar', at: sidebar('Tags'), do: 'click', side: 'inside' });
  const newTag = page.locator('button').filter({ hasText: /New tag/ });
  await d.act({ label: '1b', text: 'Click New tag', at: newTag, do: 'click', side: 'left' });
  const dialog = page.getByRole('dialog');
  await d.act({ label: '1c', text: `Enter a name: ${TAG}`, at: dialog.getByLabel('Name'), do: { type: TAG }, side: 'left' });
  await d.act({ text: 'A description is optional', at: dialog.getByLabel('Description'), do: { type: TAG_DESCRIPTION } });
  await dialog.getByText('New tag', { exact: true }).click(); // blur the field
  await d.act({ label: '1d', text: 'Click Save', at: dialog.getByRole('button', { name: 'Save' }), do: 'click', before: () => d.shot('create-tag') });
  await d.done(async (count) => (await count('tags')) > 0, 'The tag was not saved');

  await d.step(2, 'Create a schema');
  await d.act({ label: '2a', text: 'Go to Schemas', at: sidebar('Schemas'), do: 'click', side: 'inside' });
  await d.act({ label: '2b', text: 'Click New schema', at: page.locator('[data-tour="schema-create"]'), do: 'click', inShot: false });
  await d.act({ label: '2c', text: `Enter a name: ${NAME}`, at: page.getByPlaceholder('Schema Name'), do: { type: NAME }, side: 'left' });
  await d.act({ label: '2d', text: 'Open the JSON Schema tab', at: page.getByText('JSON Schema', { exact: true }).first(), do: 'click' });
  await d.act({ label: '2e', text: 'Paste the sample schema', at: page.locator('.monaco-editor').first(), do: { paste: fs.readFileSync(SAMPLE_SCHEMA, 'utf8') }, side: 'left' });
  await page.getByText('Create Schema', { exact: true }).first().click(); // blur
  await d.act({ label: '2f', text: 'Click Save Schema', at: page.getByRole('button', { name: 'Save Schema' }), do: 'click', before: () => d.shot('create-schema') });
  await d.done(async (count) => (await count('schemas')) > 0, 'The schema was not saved');

  await d.step(3, 'Create a prompt');
  await d.tall(1180);
  await d.act({ label: '3a', text: 'Go to Prompts', at: sidebar('Prompts'), do: 'click', side: 'inside' });
  await d.act({ label: '3b', text: 'Click New prompt', at: page.locator('[data-tour="prompt-create"], button:has-text("New prompt")').first(), do: 'click', inShot: false });
  await d.act({ label: '3c', text: `Enter a name: ${NAME}`, at: page.getByPlaceholder('Prompt Name'), do: { type: NAME }, side: 'left' });
  await d.act({ label: '3d', text: 'Paste the sample prompt', at: page.locator('.monaco-editor').first(), do: { paste: fs.readFileSync(SAMPLE_PROMPT, 'utf8') }, side: 'left' });
  const selects = page.locator('select');
  await d.act({ label: '3e', text: 'Choose a model: Gemini Flash Lite', at: selects.nth(0), do: { pick: await option(selects.nth(0), MODEL + ' ') }, side: 'left' });
  await d.act({ label: '3f', text: 'Choose the schema', at: selects.nth(1), do: { pick: NAME }, side: 'left' });
  await d.act({ label: '3g', text: `Tick the tag ${TAG}`, at: page.getByRole('checkbox', { name: TAG }), do: { check: true }, side: 'left' });
  await page.getByText('Create Prompt', { exact: true }).first().click(); // blur
  await d.act({ label: '3h', text: 'Click Save Prompt', at: page.getByRole('button', { name: 'Save Prompt' }), do: 'click', before: () => d.shot('create-prompt') });
  await d.done(async (count) => (await count('prompts')) > 0, 'The prompt was not saved');
  await d.tall(null);

  await d.step(4, 'Upload a document');
  await d.tall(900);
  await d.act({ label: '4a', text: 'Go to Documents', at: sidebar('Documents'), do: 'click', side: 'inside' });
  await d.act({ label: '4b', text: 'Click Upload documents', at: page.locator('[data-tour="upload-documents"]'), do: 'click', inShot: false });
  await page.locator('input[type=file]').first().waitFor({ state: 'attached' });
  await d.act({ label: '4c', text: 'Select the sample PDF', at: page.getByText('Drag files here').first(), do: { files: SAMPLE_PDF }, inShot: false });
  await d.act({ text: 'Click Continue', at: page.getByRole('button', { name: 'Continue' }), do: 'click' });
  await d.mark({ label: '4c', at: page.getByText(path.basename(SAMPLE_PDF)).first() });
  await d.act({ label: '4d', text: `Tick the tag ${TAG}`, at: page.getByRole('checkbox', { name: TAG }), do: { check: true }, side: 'left' });
  await d.act({ label: '4e', text: 'Click Continue, then Upload', at: page.getByRole('button', { name: 'Continue' }), do: 'click', side: 'left', before: () => d.shot('upload-tags') });
  const upload = page.getByRole('button', { name: /^Upload/ });
  if (await upload.count()) await d.act({ text: 'Click Upload', at: upload.last(), do: 'click' });
  await d.tall(null);

  await d.step(5, 'See the extraction results');
  await d.act({ label: '5a', text: 'Go to Documents', at: sidebar('Documents'), do: 'click', side: 'inside' });
  await d.note('OCR, then the prompt runs on the document (sped up)');
  const doc = await d.during('wait', () => waitForExtraction(page, d.org, { onChange: () => d.live() }));
  await d.act({ label: '5a', text: 'When the state is llm completed, click the document', at: page.locator('a').filter({ hasText: doc.document_name }).first(), do: 'click', inShot: false });
  await page.waitForTimeout(2500);
  await d.act({ label: '5b', text: "On the Extraction tab, expand the prompt's result", at: page.getByText(NAME, { exact: true }).first(), do: 'click', side: 'left' });
  await page.getByRole('button', { name: 'Expand all' }).first().click();
  await page.waitForTimeout(600);
  await d.shot('extraction');
}

module.exports = { quickStart, TAG, NAME };
