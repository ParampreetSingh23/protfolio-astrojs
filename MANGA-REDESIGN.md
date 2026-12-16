# Manga redesign — plan + image prompts

Goal: turn the portfolio into an animated, 3D-feeling **manga volume** about Parampreet Singh.
It should match the GitHub profile README (black/gray/white ink, screentone dots, moonlit mountains,
ink borders, grayscale screenshots), with **one spot colour: turban red** taken from the avatar.

Source of truth for content: `src/data/portfolio.ts`, resume (Dec 2026), GitHub profile README.
Keep the privacy choices from commit e258b2c: client work stays as codenames (Ledger, Arena, Beacon), no client names, no phone number.

---

## 1. Look & feel (design system)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0A0A0A` | page background on dark spreads, panel borders |
| `--paper` | `#F4F1EA` | off-white manga paper (light spreads) |
| `--tone` | `#7A7A7A` | screentone / mid gray |
| `--red` | `#D7192A` | **only** accent: turban, CTA, SFX highlights, active state |
| Display font | Outfit 800 + a manga lettering font (e.g. "Bangers" / "Komika" style, check licence) | titles, SFX |
| Body font | DM Sans (same as GitHub README) | text |
| Mono | JetBrains Mono (already in `public/fonts`) | terminal bits |

Visual rules
- Every section is a **manga page** made of panels with thick black borders (3–4px) and white gutters.
- Panels are slanted (`clip-path` polygons), never all rectangles. One "splash" panel per page.
- Screentone (halftone dots) as CSS radial-gradient or SVG pattern, speed lines as SVG.
- Product screenshots are **real**, shown grayscale, colour on hover/focus.
- Light spreads (paper) and dark spreads (ink) alternate, like the reference cards.

What to borrow from the references (ideas, not artwork)
- Shariar: huge display lettering behind the character, the character breaking the panel border, handwritten arrow callout ("I can center a div!").
- Humankind: characters sitting on/around giant letters of the name, small floating stickers.
- AniMagi: cut-corner panels, rotating circular text badge ("START" button), cards with tab handles.
- Your GitHub project cards: skewed white label tag, ink-framed tilted browser screenshot, sparkle stars, screentone corner.

---

## 2. Sections ("chapters")

| # | Section | What it shows | Key interaction / animation |
|---|---|---|---|
| 0 | **Loader** — "Vol. 01" | Book cover closing/opening, ink splash fills screen | Ink-blot SVG mask grows → reveals cover. Skippable, 1.2s max, skipped on reduced motion |
| 1 | **Cover / Hero** | Lettering logo `PARAMPREET SINGH`, subtitle "Full-stack developer · Punjab", avatar character in red turban breaking out of the panel, mountains behind. Handwritten callout: *"I can ship it to prod!"* Buttons: Read the projects · Enter the terminal | **3D parallax scene** (see §4): mountain layers, clouds, stars, character on depth planes, mouse/gyro tilt. Lettering stamps in letter by letter with "DON!" SFX |
| 2 | **Ch.1 Origin** (about) | 4-panel yonkoma strip: (1) kid in Punjab with first computer → (2) late-night DSA grind "350+ problems" → (3) cloud + Docker → (4) shipping to real users. Short bio under it | Panels slide in one by one on scroll, borders draw themselves (SVG stroke) |
| 3 | **Ch.2 The Rabbitt AI Arc** (experience) | Role card: Software Developer Intern, Apr 2026–present. Three codename missions: **Ledger, Arena, Beacon**, each as a "case file" with a red **CLASSIFIED / NDA** stamp and black redaction bars. Big numbers: **45+ users · 7 invoice APIs · 13,000 vouchers** | Numbers count up with impact frame. Stamp slams in with screen shake (2px). Redaction bars wipe away to reveal the public summary |
| 4 | **Ch.3 Projects** (product showcase) | One **splash page per project**: TisiOps, HIMS, CivicPulse, PortfolioOS | See §3 |
| 5 | **Ch.4 Arsenal** (skills) | 12-tech logo panel from GitHub README as **trading cards**, grouped: Languages / Frontend / Backend / Real-time / Data / Cloud & DevOps | Cards fan out, 3D flip on hover showing what it was used for ("Terraform → TisiOps, Beacon") |
| 6 | **Ch.5 Training log** | Live GitHub contribution snake (`activity.svg` from the profile repo) + certifications as scroll/badge stickers (Johns Hopkins, Board Infinity, IBM ×2) + education line (B.Tech CSE, Chitkara, CGPA 9.44, expected 2027) | Snake already animates; badges pop with overshoot |
| 7 | **Bonus panel: PortfolioOS** | Keep the existing Linux desktop as an easter egg at `/os`. Panel shows a CRT monitor; click → zoom *into* the screen | Camera zoom transition (View Transitions API) into the old OS |
| 8 | **Final page — "To be continued…"** | Contact: email, LinkedIn, GitHub. Character waving, speech bubble "Let's build something." | Page-curl at the bottom, "TO BE CONTINUED →" arrow slides in (JoJo-style banner, but your own design) |

Global UI
- Sticky minimal nav styled as a **chapter index tab** on the right edge (Ch.1…Ch.5), red dot on current chapter.
- Progress bar = ink filling along the page edge.
- Custom cursor: small ink dot; turns into a speech-bubble "OPEN" over clickable panels (desktop only).
- Sound off by default (reuse existing sound toggle idea): page-flip and "pop" SFX.

---

## 3. Product showcase (Ch.3) — per project

Layout per project (a two-page spread on desktop, stacked on mobile):

1. **Key-art panel** (generated illustration, §6) with project title in manga lettering + skewed category tag (like your README cards: `>_ CLOUD AUTOMATION`).
2. **3D device**: real screenshot as a texture on a tilted laptop/browser frame (three.js plane or CSS 3D), grayscale → colour on hover, slow float. Ink outline + offset black shadow.
3. **"How it works" action sequence**: the `flow` array from `portfolio.ts` rendered as numbered action panels with speed lines between them. For TisiOps: Plan → Validate → Approve → Execute → Verify, each with an SFX word.
4. **Power-up chips**: stack tags.
5. **Buttons**: Repo · Live demo · Case study (`/projects/<slug>/`).

| Project | Category tag | One-liner (keep factual) | Screenshot | Links |
|---|---|---|---|---|
| TisiOps | CLOUD AUTOMATION | Describe your app in plain English, approve the AI's plan, it provisions EC2 with Terraform and deploys with Docker | `sources/tisiops.png` | github.com/ParampreetSingh23/TisiOps |
| HIMS | HOSPITAL MANAGEMENT | Follows a patient from check-in to discharge: beds, payments, open balances | `sources/hims.png` | ParampreetSingh23/HospitalInformationManagementSystem |
| CivicPulse | CIVIC TECH / TEAM PROJECT | Residents report street problems with a photo and a pin. **I built the assignment email alerts** | README civicpulse.png | kunal-arora-1411/civic-pulse |
| PortfolioOS | THIS SITE, V1 | Portfolio as a Linux desktop; run `./github.sh` | `sources/landing.png` | protfolio-astrojs/tree/rewamp + `/os` |

HIMS and CivicPulse are **not yet in `portfolio.ts`** — add them (claims copied from the GitHub README, which were verified against the repos).

---

## 4. The 3D part (realistic plan)

GPT can make PNGs, not 3D models. So the "3D" is **2.5D**: flat manga art on layered planes in a WebGL scene, plus a few real 3D objects with toon shading.

- **Hero scene (three.js)**: 5–6 transparent PNG layers (sky, stars, far mountains, near mountains, mist, character) placed at different Z depths. Camera eases toward the mouse / device tilt → real parallax depth.
- **Manga post-processing**: halftone/screentone shader + Sobel ink-outline pass on the 3D objects; `MeshToonMaterial` with a 3-step gradient map for anything modelled (floating laptop, cloud, server rack, AWS-style cubes).
- **Particles**: drifting ink specks + twinkling stars (match the GitHub banner).
- **Project devices**: screenshot textures on a rounded plane with an outline, gentle float + tilt to cursor.
- **Performance**: load three.js only when hero is visible (dynamic import), cap DPR at 1.5, pause when tab hidden. **Mobile / reduced motion → static layered PNG with CSS parallax, no WebGL.**

## 5. Animation list

| Animation | Where | Tech |
|---|---|---|
| Ink-splash page reveal | loader | SVG mask + GSAP |
| Panel borders draw in | every page | SVG `stroke-dashoffset` on scroll |
| Panels slide/skew in with slight overshoot | every page | GSAP ScrollTrigger |
| Speed lines intensify with scroll velocity | between chapters | canvas/SVG, Lenis velocity |
| SFX words pop ("DON!", "DEPLOY!", "SHIP IT!") | hero, project flows | CSS keyframes, scale 0 → 1.2 → 1 |
| Speech bubbles type out | hero, contact | small typewriter |
| Number count-up + impact frame flash | Rabbitt AI arc | GSAP |
| CLASSIFIED stamp slam + 2px shake | case files | CSS |
| Grayscale → colour + 3D tilt on screenshots | projects | CSS filter + three.js / CSS 3D |
| Card flip | arsenal | CSS 3D transforms |
| Page-turn between routes | `/` ↔ `/projects/*` ↔ `/os` | Astro View Transitions |
| Smooth scroll | global | Lenis |

All of it must respect `prefers-reduced-motion` (show final state, no WebGL, no shake).

---

## 6. Images to generate with ChatGPT (copy-paste prompts)

**Status:** the site is built and shows a labelled placeholder wherever an image is missing.

**How to use:** start one ChatGPT chat, upload your avatar (`parampreet-manga.jpg`) first, then paste the **style lock** once, then each prompt. Ask for **PNG with transparent background** where noted. Save with the exact filename so Codex can wire them in automatically.

Put files in **`src/assets/manga/`** (png, jpg or webp). The site finds them by name at build time, optimizes them to WebP and swaps out the placeholder panel automatically. Screenshots go in `src/assets/projects/<slug>.png`.

### Style lock (paste first)
> For every image in this chat use the same style: black-and-white Japanese manga ink illustration, clean confident linework, cross-hatching and halftone screentone shading, high contrast, off-white paper (#F4F1EA) or pure black backgrounds as asked. The ONLY colour allowed is a single crimson red (#D7192A) used for the man's turban and small accents. The character is the man in the uploaded reference: young Sikh man, red dastar (turban), short beard and moustache, calm confident smile, collared shirt. Keep his face consistent with the reference in every image. No text unless I ask for it. No watermark, no signature.

### A. Brand
1. `logo-wordmark.png` (transparent, 2400×800) — *"Manga title lettering logo that reads exactly 'PARAMPREET SINGH', bold blocky hand-lettered manga title font with thick black outline, slight 3D extrusion, small halftone shading inside the letters, one red brush slash under 'SINGH'. Transparent background."*
2. `logo-mark.png` (transparent, 1024×1024) — *"Monogram logo 'PS' in manga lettering style inside a circular ink brush ring, black ink with one red dot, works at 32px. Transparent background."* → also export as favicon.
3. `og-cover.png` (1200×630) — *"Manga volume cover: the character half-body on the right, arms crossed, laptop glowing; snowy mountains and night sky with stars behind; left side empty for title text; speed lines; 'VOL. 01' small corner tag."*

### B. Hero parallax layers (all 2560×1440, transparent except sky)
4. `hero-sky.png` — *"Night sky only, manga screentone gradient from black at top to dark gray, scattered small stars and diagonal wind/speed strokes like the uploaded avatar background. No mountains."*
5. `hero-mountains-far.png` — *"Distant snowy mountain range silhouette, light gray screentone, along the bottom third. Transparent above."*
6. `hero-mountains-near.png` — *"Closer, darker mountain ridges with ink hatching and snow, bottom 40%. Transparent above."*
7. `hero-mist.png` — *"Soft horizontal mist/cloud bands in white halftone dots. Transparent background."*
8. `hero-character.png` (1600×2000) — *"The character, waist-up, three-quarter view, one hand holding an open laptop, the other pointing toward the viewer, confident smile, red turban, wind blowing his shirt, his elbow and laptop breaking out of a thick black panel border. Transparent background."*

### C. Origin yonkoma (4 panels, each 1200×900)
9. `origin-1.png` — *"The character as a young teenager in a Punjab village home at night, sitting at an old desktop computer, wide-eyed, wheat fields visible through the window."*
10. `origin-2.png` — *"The character at a desk at 2am, stacks of notebooks, monitor full of code, determined face, sweat drop, 'grinding' energy lines."*
11. `origin-3.png` — *"The character standing among floating cloud servers and shipping containers (Docker whale-like shapes but not the logo), orchestrating them with hand gestures."*
12. `origin-4.png` — *"The character pressing a big red 'deploy' button, confetti and speed lines, happy small users cheering in the background."*

### D. Project key art (each 1600×1000)
13. `kv-tisiops.png` — *"The character as a calm commander in front of five small cute robot agents lined up, each holding a sign-shaped tablet; behind them a cloud with a server rack; an approval stamp in his hand. Feeling: AI that asks permission before deploying."*
14. `kv-hims.png` — *"Hospital reception scene in manga style: the character as a developer holding a tablet showing a patient queue, a bed board on the wall, a nurse and a patient walking from check-in to discharge."*
15. `kv-civicpulse.png` — *"City street with a pothole and broken streetlight, a resident taking a phone photo, a big red map pin dropping, an envelope (email alert) flying to a city worker with a hard hat."*
16. `kv-portfolioos.png` — *"Chibi version of the character sitting inside a giant retro CRT monitor that shows a Linux desktop with a terminal window, typing."*
18. `kv-classified.png` — *"Manga case-file folder on a desk, black redaction bars over paper, a big red 'CLASSIFIED' stamp, coffee cup, silhouette of the character in shadow. Text allowed: 'CLASSIFIED' only."*

### E. Stickers & SFX (transparent, 1024×1024 each)
19. `sfx-deploy.png`, `sfx-ship-it.png`, `sfx-don.png`, `sfx-build.png` — *"Manga sound-effect lettering that reads exactly '<WORD>!', explosive jagged letters, thick black outline, white fill with red inner shadow, impact burst behind. Transparent background."*
20. `chibi-thinking.png`, `chibi-celebrate.png`, `chibi-debug.png`, `chibi-wave.png` — *"Chibi sticker of the character <thinking with hand on chin / jumping with joy / fighting a tiny bug monster with a wrench / waving goodbye>, white sticker border. Transparent background."*

### F. Textures (seamless, 1024×1024)
21. `tex-paper.png` — *"Seamless off-white manga paper texture with very subtle grain and fibres, no marks."*
22. `tex-screentone.png` — *"Seamless black halftone dot screentone, 50% density, on transparent."*
23. `tex-speedlines.png` (2048×2048) — *"Radial manga speed lines converging to the centre, black on transparent, empty centre."*

Tips: if a face drifts, re-upload the avatar and say "match the reference face exactly". Run all PNGs through TinyPNG / `squoosh` and also export `.webp`. Logos with text: check spelling letter by letter — image models often misspell; redo or hand-letter if wrong.

---

## 7. Content changes to make

- Hero subtitle: "Full-stack developer from Punjab — TypeScript, Java, AWS. I build web apps, real-time APIs and tools that automate deployments." (same voice as the README).
- Add **HIMS** and **CivicPulse** to `portfolio.ts` (+ MDX case-study pages).
- Use resume skills (add **Rust**, **LLM integration**); drop C++ only if you want to match the resume exactly.
- Add certifications section (resume).
- The retired case study redirects to the projects chapter.
- Keep: codenames, NDA notice, CGPA, "Expected 2027". Never show the phone number.
- SEO: keep `llms.txt`, sitemap, JSON-LD, the hidden plain-HTML readme for crawlers.
