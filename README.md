# WonderWorld
*Learn • Play • Explore*. A bilingual (English / नेपाली) learning-game site for ages 4–9. Static, no backend.

## Run
    npm ci
    npm run dev      # local development
    npm test         # unit and component tests
    npm run build    # type check + production build into dist/

Stack: React, TypeScript, Vite, Tailwind CSS 4, React Router (HashRouter), Vitest.

## Deploy to GitHub Pages
1. Push to `main`.
2. In the repository: Settings → Pages → Source → **GitHub Actions**.
3. Wait for the workflow, then open `https://USERNAME.github.io/REPOSITORY/`.

The Vite base is relative, so renaming the repository needs no code change.

## Adding content
- **Activity:** add an object to `src/data/activities.json` (shapes are in `src/types.ts`). Text is `[English, Nepali]`. `npm test` validates it (update the expected count).
- **Nepali words:** list each letter unit yourself, e.g. `["कि","ता","ब"]`.
- **Subject:** add it to `src/data/subjects.json` and give it activities.
- **Game type:** add the type in `src/types.ts`, a component in `src/games/`, a branch in `GameContainer.tsx` and a rule in `validate()`.

## Status
Done: six worlds, 30 activities, five game types, two simulations (water cycle, plant growth), stars and badges, multiple profiles, parent area.

Not yet done: rolling ball, solar system, human body and circuit simulations; audio instructions; screen-time limits and content settings; mascot artwork (emoji for now); mascot/transition animation library; ESLint; Playwright tests; curriculum mapping.

Nepali text and educational content need review by a teacher.

Progress is stored only in the browser. The parent gate is not a security control.
