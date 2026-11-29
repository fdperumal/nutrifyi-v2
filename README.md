# NutriFYI Website v2

Standalone scrolling client offer with the scroll-assembled balanced bowl.

- **Live:** https://nutrifyi-v2.netlify.app/ (Netlify site `nutrifyi-v2`)
- **Publish folder:** `public/` (`netlify.toml` carries the security headers and strict CSP)
- **v1 is separate:** `07_website/` and the nutrifyi-ffus site are never changed from here.

## Deploying
This Netlify site is **not linked to this repo**. Pushing to `main` does not deploy.
1. Commit and push to `main`.
2. Deploy via **Netlify MCP `deploy-site`** (`site_id: 0bc1c884-6660-4444-9ac2-68ad69555554`, from `07_website_v2/public/` with `netlify.toml` headers) — or upload `public/` by drag and drop on the `nutrifyi-v2` **Deploys** page (a zip of `public/` with a header-only `netlify.toml` at its root also works).
3. Re-test live in a fresh browser profile (cold cache) at 1440, 1024 and 390 px, on throttled Slow 4G as well, and confirm the `Content-Security-Policy` header and the new deploy ID.

## Bowl animation: rules that must not regress
- The sprite sheet `assets/bowl_side/items-atlas.webp` is preloaded in `<head>` and drawn on `<canvas id="dropCanvas">` (`js/main.js`, `initBowlRunway`).
- No full-page loader. A small loader sits on the bowl only.
- The bowl **holds** at the last stage whose sprite sheet and photo are ready, then **replays** the drops forward (20 s sheet fallback, 60 s photo fallback).
- Stage 3–5 photos load via `data-src` after the sprite sheet.
- Stage 2 drops in behind `front-rim.webp`; stages 3–5 land on top, then the next photo cross-fades in.
- `prefers-reduced-motion`: no sprite sheet, no falling pieces, clean photo swaps.
- `.dish-canvas` keeps 16:11 by capping width (never `max-height` with `aspect-ratio`).

## Programme selector (`#how`, Option D Hybrid): rules that must not regress
- **Desktop (`> 960px`):** `205vh` `.finder-runway` + sticky `.finder-sticky` (`top: 96px`) steps automatically through `coaching → workplace → membership` with a Leaf Green `.finder-opt-bar` progress hairline. All 3 semantic `.finder-panel` articles share one CSS grid cell for smooth cross-fades with zero layout jump.
- **Click-to-lock:** Clicking any left option button locks that programme in view until the visitor scrolls out of `#finderRunway` (then auto-scroll resumes).
- **Mobile (`≤ 960px`):** Sticky runway and left tab buttons hide; all 3 full `.finder-panel` cards stack openly so nothing is hidden behind clicks.
- **`prefers-reduced-motion`:** Falls back to standard clickable tabs with no sticky runway.

## Image budget
- Page photos: WebP, about 150 KB or less each. JPEGs exist only for `og:image`.
- Sprite sheet: about 250 KB or less. First load: about 1 MB.
- Don't load large images for hidden UI. Popup images are small and fetched ahead at low priority; the login avatar is lazy.

## CSP rules
No inline `<style>`, `<script>`, `style="…"` or `on…=` attributes, no external CDNs, and no `{{` anywhere under `public/`. Setting `el.style.*` from JS is fine.

## History and lessons
- Build playbook and lessons: `../05_mockups/website_v2_motion/PROCESS.md` (Part C covers this site).
- Review and evidence: `../08_audits_website/v2_bowl_audit_20261129/`.
- Key commits: `a55e466` (full-page loader; incognito failure) → `5734c4d` (preload, hold and replay, bowl-only loader, 16:11 fix) → `52b7688` (photo-aware hold, WebP photos, popup photo fetched ahead) → `63c22aa` (README) → `6658192` (Option D hybrid `#how` selector; live deploy `6b0c7ff3fc3842e6624cedfd`).
