# Tutorial kit

Shared by the tutorial videos and app screenshots in `_demos/`. Each tutorial folder has its own `steps.cjs`
(what to do in the app) and `record-video.cjs` (its cards and starting state); this folder has the rest.

| File | What |
|---|---|
| `video.cjs` | `recordTutorial({ out, title, end, setup, run, liveCaption })`: signs in, prepares the app, shows the title card, performs the steps with a visible cursor, typed text, the sub-step circles and a caption in the app's header, speeds up the waits, shows the end card and encodes the MP4 (1920x1080, H.264, no sound). The app window is 1280x720 at 1.5x, captured with Chrome's screencast and encoded with ffmpeg. |
| `lib.cjs` | Sign-in, the API, resetting a demo organization (`prepareOrg(req, name)`), uploading a document, running OCR, pasting into editors, drawing the circles, waiting for an extraction. |
| `cards.cjs` | Title and end cards in the series design: the posters' navy "docrouter" background, the white logo, an orange label, Inter (from `_brand/`). |

## The director

Steps are written against a director `d` (the full list is at the top of `../quick-start-2026/steps.cjs`):
`d.step(n, title)`, `d.act({ label, text, at, do, side })` with `do` one of `'click'`, `{ type, delay }`,
`{ press }`, `{ paste }`, `{ check: true }`, `{ pick }`, `{ files }`, `d.caption(label, text)`,
`d.during('wait', fn)` for a stretch to speed up, `d.live(text)` to reload and show the latest state.
The Quick Start's screenshot script implements the same API to capture stills instead.

## Requirements

A running DocRouter app with workers and the LLM keys the tutorial needs, a dedicated demo user (never your
own; its initials show in the header), Playwright (`PLAYWRIGHT=/path/to/node_modules/playwright`), Google
Chrome, `ffmpeg` and, for screenshots, `cwebp` (`brew install webp ffmpeg`). Credentials come from
`DOCROUTER_EMAIL` and `DOCROUTER_PASSWORD`; never commit them.

Steps must never open the organization menu in the header (it lists the user's organizations and email):
scope selectors to the part of the page they act on.
