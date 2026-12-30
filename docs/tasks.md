# umi-site: tasks

One slice per PR. Tick a slice only when its "Done when" passes. Slices 3 and 4
need a gabox-api PR first.

- [x] **1. Repo setup.** Vite + React + TS, Tailwind v4 tokens, TanStack Query,
      ESLint, Prettier, Vitest, CI, AGENTS.md, README, these docs.
      _Done when:_ format:check, lint, test and build pass locally and in CI.
- [x] **2. Static page, EN + ES.** Every section of the mockup as components, all
      text from the two dictionaries, language switch, self-hosted fonts, mobile
      layout, keyboard focus, reduced motion.
      _Done when:_ both languages render every section; tests check the switch and
      that `es` has every key of `en`; Gabox checks it in the browser.
- [x] **3. Waitlist end to end.** gabox-api PR (model, migration, schemas, POST
      and admin GET, tests), then umi-site PR (types, service, hook, form states).
      _Done when:_ a signup from local umi-site lands in local gabox-api and shows in
      the admin GET.
- [x] **4. Quotes end to end.** Same shape as slice 3.
- [x] **5. R2 assets.** Images and OG image under `umi/` on R2, loaded through
      `VITE_ASSETS_URL`.
- [ ] **6. Deploy.** Migration on gabox-api's production database, gabox-api
      redeployed with the new CORS origin, umi-site on Vercel, `/umi` rewrite in the
      portfolio's `vercel.json`.
      _Done when:_ a real signup from gabrielmayorga.dev/umi shows in the admin GET.
- [ ] **7. Launch checks.** MIT LICENSE in the Umi repo, privacy note, real prices,
      disk size and contact email, OG image.
  - [x] Privacy note under both forms; OG image remade with the example model.
  - [ ] MIT LICENSE in the Umi repo, real prices, disk size, contact email (Gabox).
- [ ] **8. Real Live2D model.** A free sample model after its license is checked,
      then Umi's commissioned model. Never Amika's.
  - [x] 8a. Live2D's free sample Mao in the hero (Gabox's choice, 2026-12-20),
        labelled as an example model, with Live2D's credit line in the footer.
  - [x] 8b. Umi's demo replies in her real voice (`public/voice/`, made on Gabox's PC),
        her mouth following the audio.
  - [ ] 8c. Umi's commissioned model replaces Mao.
