// The DocRouter Flows tutorial, step by step (director API: ../quick-start-2026/steps.cjs). The labels match
// the lettered sub-steps of the Quick start in docs/flows.md.
//
// Starting state (setup in record-video.cjs): the tag insurance_application, the schema and the prompt "ACORD
// clearance search" (the prompt without the tag, so only the flow runs it). The flow: Document event trigger
// (document.uploaded, filtered by the tag) -> Document Split -> Run LLM, and Document Split -> Run OCR -> the
// LLM's second input (the OCR text). It is saved and activated, a document is uploaded with the tag, and the
// run is opened in Executions.

const path = require('path');
const lib = require('../tutorial-kit/lib.cjs');

const TAG = 'insurance_application';
const PROMPT = 'ACORD clearance search';

async function flows(d) {
  const page = d.page;
  const req = page.context().request;
  const dialog = page.getByRole('dialog');
  const node = (name) => page.locator('.react-flow__node').filter({ hasText: name }).first();
  const handle = (name, id) => node(name).locator(`.react-flow__handle[data-handleid="${id}"]`).first();
  const addNext = (name) => node(name).locator('button[aria-label="Add next node"]').first();
  const search = page.getByPlaceholder(/Search nodes/);
  const item = (name) => page.getByText(name, { exact: true }).first();
  const closeDialog = async () => {
    if (await dialog.count()) await d.act({ text: 'Close the node', at: dialog.getByRole('button', { name: 'Close' }).first(), do: 'click', side: 'left' });
  };

  await d.step(1, 'Create a flow');
  await d.act({ label: '1a', text: 'Open Flows', at: page.locator('nav a').filter({ hasText: /^\s*Flows\s*$/ }), do: 'click', side: 'inside' });
  await d.act({ label: '1b', text: 'Click Create flow', at: page.locator('button').filter({ hasText: /Create flow/ }).first(), do: 'click', side: 'left' });
  await page.waitForTimeout(1200);

  await d.step(2, 'Add a trigger');
  await d.act({ label: '2a', text: 'Click Add first step', at: page.getByText('Add first step'), do: 'click' });
  await d.act({ label: '2b', text: 'Find the Document event trigger', at: search, do: { type: 'document event', delay: 45 }, side: 'left' });
  await d.act({ label: '2b', text: 'Double-click it to place it', at: item('Document event trigger'), do: 'dblclick', side: 'left' });
  await page.waitForTimeout(800);
  await d.act({ label: '2c', text: `Run it on documents uploaded with the tag ${TAG}`, at: dialog.getByText(TAG, { exact: true }).first(), do: 'click' });
  await closeDialog();

  await d.step(3, 'Add the processing nodes');
  await d.act({ label: '3a', text: "On the trigger's +, add Document Split", at: addNext('Document event trigger'), do: 'click' });
  await d.act({ text: 'Document Split: one item per page', at: search, do: { type: 'split', delay: 45 }, side: 'left' });
  await d.act({ text: 'Document Split: one item per page', at: item('Document Split'), do: 'dblclick', side: 'left' });
  await page.waitForTimeout(800);
  await closeDialog();
  await d.act({ label: '3b', text: "On Document Split's +, add Run LLM", at: addNext('Document Split'), do: 'click' });
  await d.act({ text: 'Run LLM: runs a prompt on each item', at: search, do: { type: 'llm', delay: 45 }, side: 'left' });
  await d.act({ text: 'Run LLM: runs a prompt on each item', at: item('Run LLM'), do: 'dblclick', side: 'left' });
  await page.waitForTimeout(800);
  await closeDialog();
  await d.act({ label: '3c', text: 'Add Run OCR', at: page.locator('button[aria-label="Add node"]'), do: 'click', side: 'left' });
  await d.act({ text: 'Run OCR: the text of each page', at: search, do: { type: 'ocr', delay: 45 }, side: 'left' });
  await d.act({ text: 'Run OCR: the text of each page', at: item('Run OCR'), do: 'dblclick', side: 'left' });
  await page.waitForTimeout(800);
  await closeDialog();
  await d.act({ label: '3d', text: 'Connect Document Split to Run OCR', at: handle('Document Split', 'out-0'), do: { dragTo: handle('Run OCR', 'in-0') }, side: 'top' });
  await d.act({ label: '3e', text: "Connect Run OCR to Run LLM's second input, the OCR text", at: handle('Run OCR', 'out-0'), do: { dragTo: handle('Run LLM', 'in-1') }, side: 'right' });
  await d.act({ text: 'Tidy up the layout', at: page.locator('button[aria-label="Tidy up"]'), do: 'click' });
  await page.locator('button[aria-label="Zoom to fit"]').click();
  await page.waitForTimeout(800);

  await d.step(4, 'Pick the prompt');
  await d.act({ text: 'Open Run LLM', at: node('Run LLM'), do: 'dblclick', side: 'left' });
  await page.waitForTimeout(800);
  await d.act({ label: '4a', text: `Choose the prompt: ${PROMPT}`, at: dialog.getByText(PROMPT, { exact: true }).first(), do: 'click' });
  await closeDialog();

  await d.step(5, 'Run it');
  await d.act({ label: '5a', text: 'Save the flow', at: page.locator('button').filter({ hasText: /^Save$/ }).first(), do: 'click', side: 'left' });
  await page.waitForTimeout(1500);
  await d.act({ label: '5b', text: 'Activate it: it now runs on every upload with the tag', at: page.locator('button').filter({ hasText: /^Activate$/ }).first(), do: 'click', side: 'left' });
  await page.waitForTimeout(1200);
  await d.caption('5c', `A document is uploaded with the tag ${TAG}`);
  const tag = ((await lib.api(req, 'GET', `/v0/orgs/${d.org}/tags`)).tags || []).find((t) => t.name === TAG);
  await lib.uploadDocument(req, d.org, path.join(lib.FILES, 'Acord80_Homeowners_App.pdf'), [tag.id]);
  await page.waitForTimeout(1500);
  await d.act({ label: '5d', text: 'Open Executions: the flow runs on the document', at: page.getByText('Executions', { exact: true }).first(), do: 'click' });
  await d.caption('', 'Split, OCR, then the prompt on each page (sped up)');
  await d.during('wait', async () => {
    for (let i = 0; i < 60; i++) {
      if (await page.getByText(/^Succeeded/).first().isVisible().catch(() => false)) return;
      if (await page.getByText(/^Failed/).first().isVisible().catch(() => false)) throw new Error('The flow run failed');
      await page.waitForTimeout(3000);
      await page.reload({ waitUntil: 'networkidle' });
      await page.getByText('Executions', { exact: true }).first().click();
      await page.waitForTimeout(800);
      await d.caption('', 'Split, OCR, then the prompt on each page (sped up)');
    }
    throw new Error('The flow did not finish');
  });
  await d.act({ text: 'The run succeeded', at: page.getByText(/^Succeeded/).first(), do: 'click', side: 'right' });
  await page.waitForTimeout(1500);
  await d.act({ label: '5e', text: "Click a node to see what it produced: here, the prompt's results", at: page.getByText('Run LLM', { exact: true }).last(), do: 'click', side: 'right' });
  await page.waitForTimeout(4000);
}

module.exports = { flows };
