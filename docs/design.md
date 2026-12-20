# umi-site: design

## Parts

```
browser ── umi-site (Vercel, static, base /umi/)
   │            └─ assets ── Cloudflare R2 (assets.gabrielmayorga.dev/umi/...)
   └─ POST /umi/waitlist, /umi/quotes ── gabox-api (api.gabrielmayorga.dev)
                                             └─ Neon PostgreSQL (umi_* tables)
```

No Render job service in v1: nothing heavy runs.

## gabox-api: `api/umi` module (separate PRs in that repo)

| Route                     | Auth            | Does                                              |
| ------------------------- | --------------- | ------------------------------------------------- |
| `POST /umi/waitlist`      | none (honeypot) | Upsert `umi_waitlist_signup` by email; 201 always |
| `POST /umi/quotes`        | none (honeypot) | Insert `umi_quote_request`; 201                   |
| `GET /umi/admin/waitlist` | admin session   | List signups, `X-Total-Count`                     |
| `GET /umi/admin/quotes`   | admin session   | List quotes, `X-Total-Count`                      |

Tables (SQLModel layered schemas, Alembic migration):

- `umi_waitlist_signup`: id, email (unique), lang (`en`/`es`), created_at (UTC).
- `umi_quote_request`: id, name, email, description, languages, lang, created_at.

CORS adds the umi-site Vercel origin; `https://gabrielmayorga.dev` and
`http://localhost:5173` are already listed.

## Frontend

- `src/index.css`: Tailwind `@theme` tokens. Night `#15122B`, night-deep, band
  `#1C1838`, panel `#201C3D`, line `#3A3468`, ink `#EEEBFA`, muted `#B8B2DA`,
  lilac `#CFC6F5`, strawberry `#FF7A90`, logo `#A98BFF`. Fonts: M PLUS Rounded 1c
  (display) and Instrument Sans (body), self-hosted.
- `src/i18n/en.ts`, `src/i18n/es.ts`: one typed dictionary each (`es` must match
  `typeof en`); `useLang()` hook returns the dictionary and a setter.
- `src/lib/api.ts` -> `src/services/umi.service.ts` -> `src/hooks/useWaitlist.ts`,
  `src/hooks/useQuote.ts` (mutations). Forms show sending, sent, error and a
  "server is waking up" note after a few seconds.
- `src/components/`: one component per page section; the hero character is an
  inline SVG until slice 8.

## Env

| Var               | Example                                 | Public? |
| ----------------- | --------------------------------------- | ------- |
| `VITE_API_URL`    | `http://localhost:8000`                 | yes     |
| `VITE_ASSETS_URL` | `https://assets.gabrielmayorga.dev/umi` | yes     |
