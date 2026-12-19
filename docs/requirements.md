# umi-site: requirements

Approved by Gabox on 2026-12-19 (build plan "Umi site: build plan", open questions
answered with the proposed defaults). Design mockup: the "Umi landing page"
design canvas.

## Goal

One public page that explains what Umi is, shows how she works, and lets people
join a waitlist for Umi or ask for a quote for their own made-to-order companion.

## In scope (v1)

1. **Page sections:** header, hero with the animated stand-in character and
   clickable command demos, what she does, how it works (live trace: heard / did /
   said), custom companion band, open source, pricing, quote form (`#quote`, where
   "Ask for a quote" leads), waitlist form, FAQ, footer.
2. **Two languages:** English and Spanish, switchable from the header. The first
   visit follows the browser language (Spanish if it starts with `es`, else
   English); the choice is remembered in `localStorage`.
3. **Waitlist:** email (required, validated by gabox-api with `email-validator`),
   language. Joining twice with the same email is not an error.
4. **Quote request:** name, email, description of the companion, languages wanted.
5. **Spam:** a hidden honeypot field; gabox-api drops requests that fill it.
6. **Assets:** images and the OG image load from Cloudflare R2 under the `umi/`
   prefix (`VITE_ASSETS_URL`).
7. **Admin reading:** Gabox reads signups and quotes through gabox-api's admin
   GETs, behind its existing session. No admin UI in this repo in v1.

## Out of scope (v1)

- Payments, accounts, confirmation emails, a third language.
- The real Live2D model (slice 8, after a license check; Amika's model never).

## Before launch

- MIT LICENSE in the Umi repo (the page calls her open source).
- Real prices (example: Umi $29 one-time, custom from $499), disk size, contact
  email, a privacy note.
- Hosting: Vercel Hobby (Gabox's choice, 2026-12-19), knowing Hobby is for
  non-commercial use; move to Vercel Pro if flagged or once selling.
