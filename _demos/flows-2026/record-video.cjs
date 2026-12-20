#!/usr/bin/env node
// Records the DocRouter Flows tutorial (MP4, 1920x1080, no sound) from a running DocRouter app: the steps in
// steps.cjs, with the shared recorder (../tutorial-kit/video.cjs). See README.md.

const path = require('path');
const lib = require('../tutorial-kit/lib.cjs');
const { recordTutorial } = require('../tutorial-kit/video.cjs');
const { flows } = require('./steps.cjs');

const ORG_NAME = process.env.DOCROUTER_FLOWS_ORG_NAME || 'Flows';

recordTutorial({
  out: process.env.VIDEO_OUT || path.join(__dirname, 'out', 'flows.mp4'),
  title: { label: 'TUTORIAL', heading: 'DocRouter Flows', sub: 'A visual pipeline that runs on every upload' },
  end: { label: 'DOCROUTER FLOWS', heading: 'It runs on every upload', sub: 'The guide: docrouter.ai/docs/flows' },
  // Starting state: the tag, the schema and the prompt (without the tag); no documents, no flows.
  async setup(page, ctx) {
    const org = await lib.prepareOrg(ctx.request, ORG_NAME);
    await lib.createSampleExtraction(ctx.request, org, { tagPrompt: false });
    return { org, path: `/orgs/${org}/dashboard` };
  },
  run: flows,
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
