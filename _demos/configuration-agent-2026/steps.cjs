// The Configuration Agent tutorial, step by step (director API: ../quick-start-2026/steps.cjs). The labels
// match the lettered sub-steps of docs/configuration-agent.md ("Use it"): 1a, 1b, 2a, 3a.
//
// Starting state (setup in record-video.cjs): the ACORD 80 application uploaded and read by OCR, with no tag,
// schema or prompt. The agent is asked to set up the extraction; every change it proposes is approved, the
// time it spends thinking is sped up, and the video ends on the extraction results.

const REQUEST =
  "Set up extraction for this form: a schema with the applicant's name and mailing address, a prompt that " +
  'uses it, and a tag that runs the prompt on forms like this one. Then run the extraction on this document.';
const MAX_ROUNDS = 12;

async function configurationAgent(d) {
  const page = d.page;
  const stop = page.locator('button[title="Stop"]');
  // Only enabled buttons: while the agent works after an approval, the buttons stay on screen, disabled.
  const approveAll = page.locator('button:not([disabled])').filter({ hasText: /^Approve all$/ });
  const approveOne = page.locator('button[title="Approve"]:not([disabled])');

  /** Wait until the agent asks for approval or has finished its turn; returns 'approve' or 'done'. */
  async function nextPause() {
    return d.during('wait', async () => {
      const until = Date.now() + 300000;
      let quiet = 0;
      while (Date.now() < until) {
        const busy = (await stop.count()) > 0;
        if (!busy && (await approveAll.first().isVisible().catch(() => false))) return 'approve';
        if (!busy && (await approveOne.first().isVisible().catch(() => false))) return 'approve';
        quiet = (await stop.count()) ? 0 : quiet + 1;
        if (quiet >= 4) return 'done'; // no Stop button and nothing to approve for 2 s
        await page.waitForTimeout(500);
      }
      throw new Error('The agent did not pause or finish');
    });
  }

  /** The tool names waiting for approval, from their cards. */
  async function pendingTools() {
    return page.evaluate(() =>
      [...document.querySelectorAll('button[title="Approve"]:not([disabled])')]
        .map((b) => b.closest('.group')?.querySelector('span.font-medium')?.textContent?.trim())
        .filter(Boolean),
    );
  }

  await d.step(1, 'Open a document');
  await d.act({ label: '1a', text: 'Open a document', at: page.locator('a').filter({ hasText: 'Acord80_Homeowners_App.pdf' }), do: 'click', side: 'right' });
  await page.waitForTimeout(2500);
  await d.act({ label: '1b', text: 'Open its Chat tab', at: page.getByText('Chat', { exact: true }).first(), do: 'click', side: 'right' });
  await page.waitForTimeout(800);

  await d.step(2, 'Describe the goal');
  const box = page.getByPlaceholder(/Message the agent/);
  await d.act({ label: '2a', text: 'Say what you need, in plain language', at: box, do: { type: REQUEST, delay: 18 }, side: 'left' });
  await d.act({ text: 'Send it', at: box, do: { press: 'Enter' } });

  await d.step(3, 'Approve the changes');
  for (let round = 0; round < MAX_ROUNDS; round++) {
    await d.caption('', 'The agent reads the document and your configuration (sped up)');
    if ((await nextPause()) === 'done') break;
    await page.waitForTimeout(600);
    const tools = await pendingTools();
    if (await approveAll.first().isVisible().catch(() => false)) {
      await d.act({ label: '3a', text: `Approve: ${tools.join(', ')}`, at: approveAll.first(), do: 'click', side: 'left' });
    } else {
      await d.act({ label: '3a', text: `Approve: ${tools[0] || 'the change'}`, at: approveOne.first(), do: 'click', side: 'left' });
    }
  }
  await d.caption('', 'Done: the schema, the prompt and the tag are set up');
  await page.waitForTimeout(2500);

  // The result: the prompt's extraction on this document.
  await d.act({ text: 'The extracted data, on the Extraction tab', at: page.getByText('Extraction', { exact: true }).first(), do: 'click', side: 'right' });
  await page.waitForTimeout(1500);
  // Open the prompt's result, then all its fields. The row is the toggle of a section named after the prompt
  // (scoped tightly: the organization menu in the header is a toggle too, and must never open on camera).
  const row = page.locator('section[aria-label] button[aria-controls][aria-expanded="false"]:visible').first();
  if (await row.count()) await d.act({ text: 'The extracted data, on the Extraction tab', at: row, do: 'click', side: 'left' });
  await page.waitForTimeout(800);
  const expand = page.locator('button[aria-label="Expand all"]:visible').first();
  if (await expand.count()) await expand.click();
  await page.waitForTimeout(3500);
}

module.exports = { configurationAgent, REQUEST };
