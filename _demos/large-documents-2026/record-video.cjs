#!/usr/bin/env node
// Records the "Process large documents with Flows" tutorial (MP4, 1920x1080, no sound) from a running DocRouter
// app: the steps in steps.cjs, with the shared recorder (../tutorial-kit/video.cjs). See README.md.
//
// Starting state, made through the API from fixture/: the tag Surgery Pre-Op Schedule, the prompt and schema
// Medical Document Page Classification, the flow Surgery schedule (Document event trigger -> Document Split ->
// Run OCR -> Run LLM -> Code (Python), active), and the 13-page synthetic surgery schedule packet uploaded with
// the tag, which the flow has already processed: the video looks at the document, the flow, its run and the
// result, like the original walkthrough.

const path = require('path');
const fs = require('fs');
const lib = require('../tutorial-kit/lib.cjs');
const { recordTutorial } = require('../tutorial-kit/video.cjs');
const { largeDocuments } = require('./steps.cjs');

const ORG_NAME = process.env.DOCROUTER_LARGE_ORG_NAME || 'Large Documents';
const FIX = path.join(__dirname, 'fixture');
const read = (f) => fs.readFileSync(path.join(FIX, f), 'utf8');

async function setup(page, ctx) {
  const req = ctx.request;
  const org = await lib.prepareOrg(req, ORG_NAME);
  const meta = JSON.parse(read('meta.json'));
  const tag = await lib.api(req, 'POST', `/v0/orgs/${org}/tags`, { name: meta.tag.name, color: meta.tag.color });
  const schema = await lib.api(req, 'POST', `/v0/orgs/${org}/schemas`, {
    name: meta.schema_name,
    response_format: JSON.parse(read('page_classifier_schema.json')),
  });
  const prompt = await lib.api(req, 'POST', `/v0/orgs/${org}/prompts`, {
    name: meta.prompt_name,
    content: read('page_classifier_prompt.txt'),
    schema_id: schema.schema_id,
    schema_version: schema.schema_version,
    tag_ids: [], // the flow runs it, page by page
    model: process.env.DOCROUTER_MODEL || meta.model,
    include: meta.include,
  });
  const graph = JSON.parse(read('flow.json').replaceAll('{{TAG_ID}}', tag.id).replaceAll('{{PROMPT_ID}}', prompt.prompt_id));
  const created = await lib.api(req, 'POST', `/v0/orgs/${org}/flows`, {
    name: graph.name,
    nodes: graph.nodes,
    connections: graph.connections,
    settings: graph.settings,
  });
  const flowId = created.flow.flow_id;
  await lib.api(req, 'POST', `/v0/orgs/${org}/flows/${flowId}/activate`, {});

  console.log('Upload the packet and wait for the flow');
  const docId = await lib.uploadDocument(req, org, path.join(FIX, 'surgery_schedule_packet.pdf'), [tag.id]);
  const until = Date.now() + 300000;
  for (;;) {
    const runs = (await lib.api(req, 'GET', `/v0/orgs/${org}/executions?flow_id=${flowId}&limit=5`)).items || [];
    const run = runs[0];
    if (run && /success/.test(run.status)) break;
    if (run && /error|fail/.test(run.status)) throw new Error('The flow run failed: ' + run.status);
    if (Date.now() > until) throw new Error('The flow did not finish');
    await new Promise((r) => setTimeout(r, 3000));
  }
  return { org, path: `/orgs/${org}/docs/${docId}`, extra: { flowId, docId } };
}

recordTutorial({
  out: process.env.VIDEO_OUT || path.join(__dirname, 'out', 'large-documents.mp4'),
  title: { label: 'TUTORIAL', heading: 'Large documents with Flows', sub: 'Split a packet, read every page, group it by patient' },
  end: { label: 'DOCROUTER FLOWS', heading: 'Any length, one page at a time', sub: 'The guide: docrouter.ai/docs/flows' },
  setup,
  run: largeDocuments,
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
