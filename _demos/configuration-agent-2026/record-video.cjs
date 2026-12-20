#!/usr/bin/env node
// Records the Configuration Agent tutorial (MP4, 1920x1080, no sound) from a running DocRouter app: the
// steps in steps.cjs, with the shared recorder (../tutorial-kit/video.cjs). See README.md.

const path = require('path');
const lib = require('../tutorial-kit/lib.cjs');
const { recordTutorial } = require('../tutorial-kit/video.cjs');
const { configurationAgent } = require('./steps.cjs');

const ORG_NAME = process.env.DOCROUTER_AGENT_ORG_NAME || 'Configuration Agent';

recordTutorial({
  out: process.env.VIDEO_OUT || path.join(__dirname, 'out', 'configuration-agent.mp4'),
  title: { label: 'TUTORIAL', heading: 'The Configuration Agent', sub: 'It sets up extraction for you, with your approval' },
  end: { label: 'CONFIGURATION AGENT', heading: 'Describe it, approve it', sub: 'The guide: docrouter.ai/docs/configuration-agent' },
  // Starting state: the ACORD 80 application uploaded and read by OCR; no tag, schema or prompt.
  async setup(page, ctx) {
    const org = await lib.prepareOrg(ctx.request, ORG_NAME);
    const id = await lib.uploadDocument(ctx.request, org, path.join(lib.FILES, 'Acord80_Homeowners_App.pdf'));
    console.log('OCR the sample document');
    await lib.runOcr(ctx.request, org, id);
    return { org, path: `/orgs/${org}/docs` };
  },
  run: configurationAgent,
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
