# umi-site

The landing page for [Umi](https://github.com/Gaboxqc/Umi), a fully offline anime
companion who lives on your Windows PC: what she is, how she works, and how to get
her or order your own companion.

- Frontend only: React + Vite + TypeScript + Tailwind v4 + TanStack Query.
- English and Spanish.
- The waitlist and quote requests are stored by
  [gabox-api](https://github.com/Gaboxqc/gabox-api) (`/umi` routes).
- Served at `gabrielmayorga.dev/umi` (Vercel).

## Run it

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Open http://localhost:5173/umi/. Rules for changing it are in [AGENTS.md](AGENTS.md);
the spec is in [docs/](docs/).
