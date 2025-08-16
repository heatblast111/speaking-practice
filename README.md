# Speak Practice — Staged Verbal Training

A minimal Next.js app for practicing speaking:
- 72 stages grouped by difficulty and length.
- Play "model" audio via the browser's Text-to-Speech (American or British).
- Record yourself with the microphone, then replay and compare.
- No database; fully static + browser APIs (ideal for Vercel).

## Run locally
```bash
npm i
npm run dev
```

Visit http://localhost:3000

## Deploy to Vercel
- Push this repo to GitHub/GitLab.
- Import into Vercel → Framework: Next.js → Build Command: `next build` → Output: `.next` (defaults).
- Ensure the site is served over HTTPS so mic permissions and TTS voices are available.

## Notes
- TTS uses `en-US` or `en-GB` voices exposed by your OS/browser. If a voice is not available, the browser will pick the closest available voice.
- Microphone relies on the MediaRecorder API and requires a secure context (HTTPS).
- Your recordings stay in the page memory and are not uploaded anywhere.
