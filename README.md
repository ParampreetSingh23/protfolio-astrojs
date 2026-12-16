# Parampreet Singh — Manga portfolio

The Astro home page at `/` tells my story in seven manga chapters. Read about my work at Rabbitt AI, explore three public projects, or flip the skill cards to see where I used each technology.

Choose **Enter the terminal** to open PortfolioOS at `/os/`. On this Linux-style desktop you can open files, run shell scripts, and type `./github.sh` to browse my GitHub profile.

Live: https://portfolio.parampreetsingh.dev

## Run locally

Requires Node.js 22.12+.

```sh
npm install
npm run dev        # http://localhost:4321
npm test           # terminal command engine
npm run check      # astro check
npm run build      # static output in dist/client
npm run deploy     # build + wrangler deploy (Cloudflare Workers)
```

## How it fits together

| Path | What it does |
| --- | --- |
| `src/pages/index.astro` | Assembles the manga home page at `/` and links the chapter navigation to each section. |
| `src/components/chapters/` | Contains Cover, Origin, Arc, Projects, Arsenal, TrainingLog and Finale, in reading order. |
| `src/data/portfolio.ts` | Supplies the shared profile, projects, skills, experience and dates. Private case studies use the codenames Ledger, Arena and Beacon. |
| `src/scripts/manga/` | `motion.ts` handles chapter reveals, counters, card flips and scroll progress. It loads the Three.js scene in `hero3d.ts` on supported desktops. |
| `src/assets/manga/` | Holds illustrations and stickers. Drop in a file with the expected name to replace its placeholder on the next build. |
| `src/components/manga/` | `MangaArt.astro` and `Sticker.astro` discover files with `import.meta.glob`. Missing art gets a labelled panel. Missing stickers fall back to lettering when text is supplied, or disappear. |
| `src/pages/os.astro` | Renders PortfolioOS at `/os/` and a plain HTML summary for visitors without JavaScript. |
| `src/scripts/os.ts`, `icons.ts`, `terminal.ts` | Power the desktop, icons, virtual filesystem and terminal commands. The command tests live in `tests/terminal.test.mjs`. |
| `src/pages/projects/*.mdx` and `src/layouts/ProjectLayout.astro` | Render each case study at `/projects/<slug>/`. |
| `src/layouts/Layout.astro` | Sets canonical URLs, social previews and structured data. |
| `src/pages/{robots.txt,sitemap.xml,llms.txt,llms-full.txt}.ts` | Generate crawler instructions, the sitemap and plain text portfolio summaries at build time. |
| `src/styles/` | `manga.css` defines the ink, paper and red palette and chapter layouts. `doc.css` styles case studies. `base.css` and `os.css` style the desktop. |
| `public/` | Serves fonts, logos, icons and the social preview directly. |

## Editing content

- **Change a fact or add a project:** edit `src/data/portfolio.ts` and bump `updated`. The desktop, terminal, sitemap, `llms*.txt` and JSON-LD all follow. A new project also needs `src/pages/projects/<slug>.mdx`.
- **Add a desktop script:** add an entry to `scripts` in `src/scripts/terminal.ts`. It appears on the desktop automatically. Add a test line.
- **Social preview:** edit `public/og-image.svg`, then re-render it to a 1200×630 PNG with any headless Chromium.

## Notes

- Ordinary sites can't be framed: GitHub and LinkedIn send `X-Frame-Options`. So the mini browser renders GitHub from `api.github.com` (60 requests/hour per visitor IP) and shows a card for LinkedIn. Same-origin pages and sites that allow framing load in an iframe.
- Theme and sound preferences live in `localStorage`; the site works without them.
- Domain move from the apex to `portfolio.` is documented in `DOMAIN-MIGRATION.md`. SEO/GEO status is in `GEO-ANALYSIS.md`.
