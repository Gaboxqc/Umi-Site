# AGENTS.md: rules for anyone (human or AI) changing umi-site

umi-site is the public landing page for Umi, the offline anime companion
(github.com/Gaboxqc/Umi), served at `gabrielmayorga.dev/umi`. This repo is the
frontend only. Everything stored (waitlist, quote requests) lives in gabox-api
(github.com/Gaboxqc/gabox-api, module `api/umi`). Spec: `docs/requirements.md`,
`docs/design.md`, `docs/tasks.md`.

## Commands (PowerShell, repo root)

```powershell
npm install
npm run dev            # http://localhost:5173/umi/
npm run format:check   # prettier
npm run lint           # eslint
npm test               # vitest
npm run build          # tsc -b (type check) + vite build
```

CI runs format:check, lint, test and build on every push to main and every PR.

## Conventions

- One slice from `docs/tasks.md` per PR; stop after each slice for Gabox's OK.
- Server data goes through three layers: `src/lib/api.ts` (one Axios instance) ->
  `src/services/*.service.ts` (typed functions, no React) -> `src/hooks/*` (TanStack
  Query). Components never call Axios or services directly.
- Types in `src/types/` mirror gabox-api's Read/Create schemas. No `any`.
- Tailwind v4 is CSS-first: tokens live in `@theme` in `src/index.css`. No
  `tailwind.config.js`.
- Two languages, English and Spanish, from v1. Every visible string lives in
  `src/i18n/en.ts` and `src/i18n/es.ts` (same typed shape). No i18n library.
- Vite `base` is `'/umi/'`: gabrielmayorga.dev rewrites `/umi` to this project.
- Commits are authored as Gaboxqc. Windows paths and PowerShell in docs.
- New dependencies, features or abstractions need Gabox's approval first.

## Never

- Put a key or secret in a `VITE_*` variable: those are baked into the public bundle.
- Store data in this repo or call a database from the browser: gabox-api owns it.
- Use Amika's, OpenAmika's or Hana's model, art, names or voice. Until Umi's own
  Live2D model exists, the hero shows Live2D Inc.'s free sample Mao, labelled as an
  example, with Live2D's credit line (`public/live2d/README.md`).
- Skip, disable or weaken a test or a CI step to get green.
- Commit `.env`, `dist/` or `node_modules/`.
