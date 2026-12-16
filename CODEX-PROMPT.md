# Codex prompt: finish the manga portfolio

Copy everything below the line into Codex.

---

You are finishing a manga-style redesign of an Astro 7 portfolio. The repo is `/Users/pampi/Workstation/protfolio-astrojs`, on branch `manga-redesign`. Most of the work is done and builds cleanly. Do only the tasks below, keep the existing design system, and do not commit, push or deploy. I will review and deploy myself.

## How the site fits together (read before editing)

- `src/pages/index.astro`: the manga home page. It is built from the chapters in `src/components/chapters/`: Cover, Origin, Arc, Projects, Arsenal, TrainingLog and Finale.
- `src/pages/os.astro`: the old Linux-desktop portfolio. It now lives at `/os/`.
- `src/data/portfolio.ts` is the single source of truth for every project, skill and date. Public projects are TisiOps, HIMS and CivicPulse. Client work is private and uses codenames: Ledger, Arena and Beacon.
- `src/styles/manga.css` holds the design tokens: ink `#0a0a0a`, paper `#f4f1ea`, red `#d7192a`.
- `src/components/manga/MangaArt.astro` and `Sticker.astro` load images from `src/assets/manga/` through `import.meta.glob`. If a file is missing they render a placeholder, so adding a correctly named file is enough to show it. There are no code changes needed for images.
- `src/scripts/manga/hero3d.ts` draws the three.js toon props behind the hero, on desktop only.
- Commands: `npm run dev`, `npm run build`, `npm test`, `npx astro check`.

## Task 1: Remove the public resume PDF

`public/resume.pdf` is still deployed at `/resume.pdf`. It contains a phone number and the real client project names. The site deliberately hides those behind codenames, and one former public project was removed from the portfolio. Delete the file. Then search `src`, `astro.config.mjs` and the generated `llms.txt`/`llms-full.txt`/`sitemap.xml` routes for any remaining `resume` link or reference and remove it. If any old URL might be linked from elsewhere, add a redirect for `/resume.pdf` to `/#contact` in `astro.config.mjs` `redirects`.

## Task 2: Remove stale names everywhere

Search the whole repo, excluding `node_modules` and `dist`, case-insensitively, for the old project slugs on the left side of the redirects in `astro.config.mjs`. Include the two-word spelling of the retired project.

- In `src/**`, `tests/**` and `public/**` (text files), none should remain, except the redirects in `astro.config.mjs` that send old URLs to the codename pages. Use each redirect’s destination to identify the codename (Arena, Ledger or Beacon). Remove references to the retired project.
- `README.md` still describes the site as a Linux desktop at `/`. Rewrite its intro and its "How it fits together" table for the new structure: the manga home page at `/`, the desktop at `/os/`, the chapters folder, `src/scripts/manga/`, `src/assets/manga/`, and the image-placeholder behaviour.
- `GEO-ANALYSIS.md`: update the case-study URL list to `/projects/{ledger,arena,beacon,tisiops,hims,civicpulse}/`.

## Task 3: Phone layout check of the hero

At a 375×812 viewport, check the hero (`src/components/chapters/Cover.astro`, `.hero-figure` with the `.cutout` image `hero-character.png`). The character, the "I can ship it to prod!" speech bubble and the DON! sticker must all be fully inside the viewport, with no horizontal scroll (`document.documentElement.scrollWidth === innerWidth`). Also make sure nothing covers the face or the laptop screen. Fix by editing the `@media (max-width: 980px)` and `(max-width: 520px)` rules in `src/styles/manga.css` only. Do the same check at 768px and 1024px.

## Task 4: Final checks

1. `npx astro check` reports 0 errors.
2. `npm test` passes.
3. `npm run build` succeeds.
4. Open every built page (`/`, `/os/`, and every `/projects/*/` page) and confirm there are no console errors and no horizontal overflow at 375px and 1440px.
5. With `prefers-reduced-motion: reduce` emulated, every chapter's content must be visible without scrolling animations.

Report what you changed, file by file, and anything you could not fix.

## Out of scope

- Do not generate, edit or rename images. The images still missing are `kv-tisiops.png`, `kv-hims.png`, `kv-civicpulse.png` and `origin-1.png` to `origin-4.png`. I am generating them myself.
- Do not change the copy in `portfolio.ts` apart from the removals in Task 2.
- Do not touch `wrangler.jsonc`, do not run `npm run deploy`, and do not commit.
