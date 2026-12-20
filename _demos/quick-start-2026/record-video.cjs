#!/usr/bin/env node
// Records the Quick Start as a tutorial video (MP4, 1920x1080, no sound) from a running DocRouter app: the
// steps in steps.cjs (the same as the screenshots), with the shared recorder (../tutorial-kit/video.cjs).
// See README.md for how to run it.

const path = require('path');
const lib = require('../tutorial-kit/lib.cjs');
const { recordTutorial } = require('../tutorial-kit/video.cjs');
const { quickStart } = require('./steps.cjs');

recordTutorial({
  out: process.env.VIDEO_OUT || path.join(__dirname, 'out', 'quick-start.mp4'),
  title: { label: 'TUTORIAL', heading: 'Quick Start', sub: 'From a document to structured data in five steps' },
  end: { label: 'QUICK START', heading: 'Ready for your documents', sub: 'The step-by-step guide: docrouter.ai/docs/quick-start' },
  liveCaption: 'OCR, then the prompt runs on the document (sped up)',
  async setup(page, ctx) {
    const org = await lib.prepareOrg(ctx.request);
    return { org, path: `/orgs/${org}/dashboard` };
  },
  run: quickStart,
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
