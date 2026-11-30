# Christmas PWA

React + TypeScript + Vite, HashRouter, no backend.

## Run
    npm install
    npm run typecheck
    npm run build      # output in dist/
    npm run dev

## Deploy (GitHub Pages)
Push to GitHub, then either `npx gh-pages -d dist` after build, or upload `dist/` via a Pages workflow.
Vite `base` is './', so it works under any repo name. On iPhone: open in Safari > Share > Add to Home Screen.

## Update content (never resets unlock status)
All in `src/content/`:
- `passwords.ts` – password per date (empty = cannot unlock)
- `letters.ts` – 25 letters
- `activityAssignments.ts` – which date gets which activity (9 ids)
- `activities/*.ts` – content for each activity
- Media: `public/media/{audio,video,images/...}`; reference as `media/audio/x.mp3`

## Unlock status
Stored only in localStorage key `christmas.unlocked` ({"2026-12-01": true,...}) on each device.
Not tied to content, passwords, or app version. Wish: `christmas.wish`; bucket ticks: `christmas.bucket`.
Keep date ids and destination ids stable. The service worker is network-first and never touches localStorage.
