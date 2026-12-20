// "Process large documents with Flows", step by step (director API: ../quick-start-2026/steps.cjs), after the
// original walkthrough: a 13-page surgery schedule packet with several patients, the flow that splits it into
// pages, reads and classifies each page and groups the pages by patient, its run, and the result on the
// document. Captions only (no lettered circles): docs/flows.md has no numbered steps for this recipe.
//
// Starting state (record-video.cjs): the flow is active and has already processed the packet; the video opens
// on the document.

const FLOW = 'Surgery schedule';
const TAG = 'Surgery Pre-Op Schedule';

async function largeDocuments(d) {
  const page = d.page;
  const dialog = page.getByRole('dialog');
  const node = (name) => page.locator('.react-flow__node').filter({ hasText: name }).first();
  const sidebar = (name) => page.locator('nav a').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });
  const closeDialog = async () => {
    if (await dialog.count()) await dialog.getByRole('button', { name: 'Close' }).first().click();
    await page.waitForTimeout(500);
  };

  await d.step(1, 'A large document');
  await page.waitForTimeout(1500);
  await d.caption('', 'A surgery schedule packet: 13 pages, several patients (synthetic data)');
  await page.waitForTimeout(2500);
  const next = page.locator('button[title="Next page"], button[aria-label="Next page"]').first();
  const captions = [
    'Page 1: the weekly schedule lists the patients',
    "Then each patient's own pages: pre-op screening, consent, labs",
    "Then each patient's own pages: pre-op screening, consent, labs",
    'The next patient starts here',
  ];
  for (const text of captions) {
    await d.act({ text, at: next, do: 'click', side: 'left' });
    await page.waitForTimeout(900);
  }
  await d.caption('', 'Hundreds of pages would not fit in one prompt: a flow reads the packet page by page');
  await page.waitForTimeout(2800);

  await d.step(2, 'The flow');
  await d.act({ text: 'Open Flows', at: sidebar('Flows'), do: 'click', side: 'inside' });
  await page.waitForTimeout(1200);
  await d.act({ text: `Open the flow: ${FLOW}`, at: page.getByText(FLOW, { exact: true }).first(), do: 'click', side: 'right' });
  await page.waitForTimeout(1800);
  await page.locator('button[aria-label="Zoom to fit"]').click().catch(() => {});
  await page.waitForTimeout(800);
  const nodes = [
    ['Document event trigger', `It starts when a document is uploaded with the tag ${TAG}`],
    ['Document Split', 'Document Split: one item per page, for documents of any length'],
    ['Run OCR', 'Run OCR: the text of each page'],
    ['Run LLM', "Run LLM: a prompt classifies each page and reads the patient's name, date of birth and record number"],
    ['Code (Python)', 'Code (Python): groups the pages by patient, and makes one PDF per patient'],
  ];
  for (const [name, text] of nodes) {
    await d.act({ text, at: node(name), do: 'dblclick', side: 'bottom' });
    await page.waitForTimeout(2600);
    await closeDialog();
  }

  await d.step(3, 'The run');
  await d.act({ text: 'Open Executions: the run on the packet', at: page.getByText('Executions', { exact: true }).first(), do: 'click' });
  await page.waitForTimeout(1500);
  await d.act({ text: 'It succeeded: split, OCR and the prompt on every page, then the grouping', at: page.getByText(/^Succeeded/).first(), do: 'click', side: 'right' });
  await page.waitForTimeout(2000);
  await d.act({ text: "The Code node's output: one record per patient, with their pages, and a PDF for each", at: page.getByText('Code (Python)', { exact: true }).last(), do: 'click', side: 'right' });
  await page.waitForTimeout(4000);

  await d.step(4, 'The result, on the document');
  await d.act({ text: 'Open Documents', at: sidebar('Documents'), do: 'click', side: 'inside' });
  await page.waitForTimeout(1200);
  await d.act({ text: 'Open the packet', at: page.locator('a').filter({ hasText: 'surgery_schedule_packet.pdf' }).first(), do: 'click', side: 'right' });
  await page.waitForTimeout(2500);
  await d.act({ text: "The document's Flows tab: the flow's result", at: page.getByText('Flows', { exact: true }).last(), do: 'click', side: 'bottom' });
  await page.waitForTimeout(1500);
  // The result row expands on a click in its empty middle (its title is a link to the flow).
  const row = page.locator('div.cursor-pointer').filter({ hasText: FLOW }).last();
  await d.act({ text: "The flow's result: the schedule pages, three patients, no unknown pages", at: row, do: 'click', side: 'bottom' });
  await page.waitForTimeout(3000);
  // Open the first patient: the row of the first "0" in the visible panel (the arrays above it are collapsed);
  // its toggle is the button at the start of the row.
  const firstPatient = page
    .locator('[role="tabpanel"]:visible')
    .getByText('0', { exact: true })
    .first()
    .locator('xpath=ancestor::div[contains(@class,"px-2")][1]')
    .locator('button')
    .first();
  if (await firstPatient.count()) {
    await d.act({ text: 'Each patient: record number, name, date of birth, and their pages in the packet', at: firstPatient, do: 'click', side: 'left' });
  }
  await page.waitForTimeout(6000);
}

module.exports = { largeDocuments };
