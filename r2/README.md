# Files for Cloudflare R2

Everything under `r2/umi/` is uploaded to the `gabox-media` bucket under the same
key, and served from `https://assets.gabrielmayorga.dev/umi/...` (`VITE_ASSETS_URL`).
The site never uploads anything; this folder is the source of truth.

| File            | Bucket key   | Used by                                    |
| --------------- | ------------ | ------------------------------------------ |
| `r2/umi/og.png` | `umi/og.png` | Link previews (`og:image` in `index.html`) |

## Upload

Cloudflare dashboard → R2 → `gabox-media` → **Upload**, into the folder `umi`
(create it the first time), and pick the file. Then check it opens:
https://assets.gabrielmayorga.dev/umi/og.png

Uploading a file with the same name replaces it. Link previews are cached by
each app (Discord, WhatsApp, X), so a changed image can take a while to show.

## Regenerate the share image

`r2/og.html` is its source (1200×630, the page's own fonts and the example
model Mao, `r2/mao.png`, cut out of the live hero). In Chrome: open the file, press F12, turn on the device toolbar
(Ctrl+Shift+M), set the size to 1200 × 630 and zoom 100%, then choose
**Capture screenshot** from the toolbar's ⋮ menu. Save it over `r2/umi/og.png`
and upload it again.
