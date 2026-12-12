# Skategress

A session coach for skateboarders. It knows your park and your tricks and turns a couple of hours at the park into a plan: refresh what's fading, bring back what you've forgotten, learn one new thing.

## What's in it

- **Archaeology** — onboarding where you mark every trick: can do / sometimes / back in the day / never.
- **Trick matrix** — each trick is split into trick × side (FS/BS) × stance (regular, fakie, nollie, switch) × obstacle, with five mastery levels.
- **Fading** — known tricks have a spaced-repetition interval; when it runs out they come back in the warm-up.
- **Your park** — a map editor with ledges, rails, banks, quarters and more. Each obstacle shows what you've landed on it and what to try next.
- **Today's plan** — warm-up → project → variations → bring it back → game (S.K.A.T.E. against yourself, or a line), shaped by time and how you feel.
- **At the park** — big Landed / Bail buttons, timers, tips and progressions for every trick.
- **Debrief** — what clicked, what didn't, a note to yourself for next time.
- **Progress** — "Catch up with your {year} self" quest, skill radar, park collection, achievements, share cards.

Data lives on the device (IndexedDB). Backup and restore go through a JSON file in Settings.

## Development

```bash
npm install
npm run dev      # local dev server
npm test         # domain logic tests
npm run build    # production build into dist/
npm run icons    # re-render PNG icons from public/icon.svg
```

Stack: Vite, React, TypeScript, Zustand, vite-plugin-pwa. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

Trick content lives in `src/data/tricks-flat.ts` and `src/data/tricks-obstacle.ts` (English and Russian).
