# Image prompts for the manga portfolio

Save every image into `src/assets/manga/` with the **exact filename** shown (png, jpg or webp). The site finds it at the next build and replaces the placeholder. No code changes needed.

## How to generate

1. Open **one** ChatGPT chat for all images, so the character stays consistent.
2. Upload your avatar (`parampreet-manga.jpg`) first.
3. Paste the **Style lock** below once.
4. Paste the prompts one at a time. Pick the size in ChatGPT that matches the **Size** line.
5. If the face drifts, re-upload the avatar and say: *"Redo it. Match the face in the reference exactly: same eyes, nose, beard shape and turban wrap."*
6. For anything marked **Transparent**, ask for a transparent background. If ChatGPT gives a white one, remove it with remove.bg or Photoshop, then save as PNG.
7. Check spelling on every image that contains words. Image models often misspell. Regenerate if any letter is wrong.

Sizes: **Square** = 1024×1024 · **Landscape** = 1536×1024 · **Portrait** = 1024×1536.
The site crops images to fit their panel, so keep the main subject in the **centre 70%** of the frame.

---

## Style lock (paste once, before everything else)

```
For every image in this chat, use exactly the same art style:

STYLE: Black-and-white Japanese seinen manga ink illustration. Clean, confident G-pen linework with varied line weight (thick outer contours, fine inner detail). Shading with cross-hatching and halftone screentone dots, like a printed manga page. High contrast. Crisp edges, no blur, no gradients that look digital-airbrushed, no 3D render look, no photorealism.

COLOUR: Pure black ink, white and grays only. The ONLY colour allowed anywhere is one crimson red (#D7192A). Use it for the man's turban and, only where I say, small accents. Nothing else is coloured.

CHARACTER: The man in the uploaded reference photo. He is a young Sikh man in his early twenties with a neatly tied crimson red dastar (turban), dark eyes, thick eyebrows, a short full beard and moustache, and a calm, confident half-smile. Default outfit: a light collared button-up shirt with the sleeves slightly rolled. Keep his face, beard shape and turban wrap identical to the reference in every image.

RULES: No text, letters, numbers, logos, signatures or watermarks unless I explicitly ask for specific words. No real brand logos (no AWS, Docker, GitHub or Apple logos). Leave a little breathing room around the subject.

Reply "Style locked" and wait for my first prompt.
```

---

## 1. Hero (top of the page). Most important.

### `hero-character.png` · Portrait · Transparent
```
Image 1: hero character cut-out.

Waist-up portrait of the character, turned three-quarters toward the viewer, slight low angle so he looks heroic. His left arm holds an open laptop against his hip, with the screen facing the viewer and glowing white; on the screen are a few short black horizontal lines suggesting code (no readable text). His right hand points straight at the viewer with a confident grin, like a manga protagonist on a volume cover.

Wind blows from the left: his shirt collar and sleeves ripple and a few motion streaks trail behind him. Crisp cross-hatching on the shirt folds, screentone shading on the shadow side of the face. The turban is solid crimson red with black ink fold lines.

A thick black manga panel border cuts diagonally across the lower-left, and his pointing hand and the laptop corner break OUT of that border, overlapping it, to create depth.

Background: fully transparent. Only the character, the laptop, the broken panel border fragment and the wind streaks.
```

### `logo-wordmark.png` · Landscape · Transparent (optional)
```
Image 2: title lettering logo.

Manga volume-cover title lettering that reads exactly, on two lines:
Line 1: PARAMPREET
Line 2: SINGH (slightly indented to the right)

Ultra-bold, blocky, hand-lettered display font with sharp corners, white fill, thick black outline, and a black 3D extrusion going down-right. Fine halftone dots inside the bottom third of each letter. A single crimson red brush slash sweeps under the word SINGH. Small black ink speed lines burst out behind the letters.

Transparent background. Spell every letter exactly: P-A-R-A-M-P-R-E-E-T  S-I-N-G-H.
```

### Optional: 3D parallax layers (all Landscape). Use them as a set of 4; the site needs at least 2.
These replace the mountain photo behind the hero with layered depth.

**`hero-sky.png`** (not transparent)
```
Night sky only, for a parallax background. Solid black at the top fading to very dark gray at the bottom through halftone screentone dots. A large full moon in the upper-middle, drawn in detailed ink with crater hatching. Scattered small white stars and a few four-pointed sparkle stars. Diagonal manga wind streaks across the upper right. No mountains, no ground, no people.
```
**`hero-mountains-far.png`** · Transparent
```
A distant snowy Himalayan mountain range for a parallax layer. Only the mountains, across the bottom 45% of the image. Light gray screentone peaks, snow drawn as white with fine ink edges, soft and low contrast to feel far away. Everything above the ridgeline is fully transparent.
```
**`hero-mountains-near.png`** · Transparent
```
Closer, darker mountain ridges and a pine-tree line for a parallax layer, across the bottom 38% of the image. Strong black ink, dense cross-hatching, sharp snow highlights, a few tall pine silhouettes on the far left and far right edges. Everything above the ridge is fully transparent.
```
**`hero-mist.png`** · Transparent
```
Two or three soft horizontal bands of mist and low cloud drifting across the lower-middle of the image, drawn only with white halftone dots and a few thin white ink curls. Everything else fully transparent. No mountains, no sky.
```

---

## 2. Chapter 01: Origin story (four comic panels). Portrait each.

Each panel is shown tall and narrow, so keep him centred.

### `origin-1.png`
```
Origin panel 1 of 4: "Punjab, where it starts."

The character as a 14-year-old boy (younger face, smaller turban in the same crimson red, no beard yet) sitting at an old boxy desktop computer at night in a modest Punjabi home. The monitor glow lights his wide, curious eyes. Through the window behind him: wheat fields under a starry sky and a distant water tank silhouette. Warm, quiet, nostalgic mood. Heavy black shadows in the room, screentone on the walls.
```

### `origin-2.png`
```
Origin panel 2 of 4: "The grind."

The character as a college student at his desk at 2 a.m. Stacks of notebooks and open textbooks, a mug, and a desk lamp casting a hard pool of light. A monitor full of abstract code lines (no readable text). He leans in, focused and determined, with a single manga sweat drop. Behind him, dramatic radial "concentration lines" burst outward. A wall clock shows the hands at 2 o'clock (no numbers).
```

### `origin-3.png`
```
Origin panel 3 of 4: "Into the cloud."

The character, now an adult, standing confidently and conducting with both hands like an orchestra conductor. Around him float stylised cloud shapes, small server racks and stacked shipping-container boxes, all connected by thin glowing dotted lines. A small whale-like container ship floats among them (a generic whale, not a logo). Low camera angle, sense of scale and control. Speed lines in the background.
```

### `origin-4.png`
```
Origin panel 4 of 4: "Ship it."

The character slamming his palm onto a big round crimson red button on a desk. A shockwave of manga impact lines bursts outward. Confetti and small four-pointed stars fly everywhere. In the background, a small crowd of simple, happy silhouette figures cheer with raised arms. He has a huge victorious grin. Maximum energy, dynamic tilted composition.
```

---

## 3. Chapter 03: project key art. Landscape each.

Each one sits above that project's screenshot. Keep it dramatic and readable at small size.

### `kv-tisiops.png`
```
Project key art for "TisiOps", an AI that deploys apps only after a human approves its plan.

The character stands centre-frame like a calm commander, arms relaxed, holding a large rubber stamp in one hand. In front of him, five small, cute, rounded robot helpers stand in a neat row, each holding up a blank clipboard toward him, waiting for approval. One robot at the end is already rolling a server rack toward a big fluffy cloud floating in the background. The cloud has a small server rack and a container box resting on it.

Mood: controlled, trustworthy, slightly playful. Screentone on the sky, crisp linework on the robots. The ONLY red is his turban and the ink pad of the stamp. No text.
```

### `kv-hims.png`
```
Project key art for "HIMS", a hospital management system that follows a patient from check-in to discharge.

A clean, bright hospital reception and ward in manga style. In the foreground, the character in a light shirt holds a tablet and looks at it, smiling. On the wall behind him is a large bed board with a grid of small bed icons (some filled black, some empty white, no text). In the midground, a patient with a wristband walks from a check-in desk on the left toward an exit door on the right, escorted by a nurse in scrubs, which shows the journey. A small potted plant and a reception bell add detail.

Calm, organised, caring mood. Soft screentone shading. Only the turban is red. No text, no medical logos, no red crosses.
```

### `kv-civicpulse.png`
```
Project key art for "CivicPulse", where residents report street problems with a photo and a map pin, and city staff get an email when a job is assigned to them.

An Indian city street at dusk. In the foreground left, a resident holds up a smartphone, photographing a large pothole and a broken, dark streetlight. Above the pothole, a big crimson red map pin is dropping from the sky with small impact lines. From the pin, a white envelope with motion lines flies across the frame to the right, where a city worker in a hard hat and reflective vest catches it and looks up, alert.

Busy but readable composition, auto-rickshaw and shop shutters in the background, screentone sky. The only red is the map pin. The character does NOT appear in this one. No text.
```

### `kv-classified.png`
```
Key art for confidential client projects under NDA.

A dramatic top-down view of a manga case-file folder lying open on a dark wooden desk. The papers inside are covered in thick black redaction bars. A large crimson red rubber stamp mark reads exactly "CLASSIFIED" diagonally across the top page. Next to the folder: a coffee cup leaving a ring stain, a fountain pen and a laptop corner. In the upper-right corner, the character's silhouette in deep shadow with only the red turban visible, as if he is watching over it.

Noir, mysterious mood with heavy blacks and hard light from a desk lamp. The only text anywhere is the word CLASSIFIED, spelled exactly C-L-A-S-S-I-F-I-E-D.
```

---

## 4. Final page

### `chibi-wave.png` · Square
```
Chibi (super-deformed) sticker of the character: a big head and a small body, about 2.5 heads tall. He waves goodbye with one hand raised high and holds a small laptop under the other arm, with a big friendly closed-eye smile and a tiny sparkle near his head. Red turban, light shirt.

Thick white sticker border around the whole figure, with a soft black drop line under the border, like a die-cut sticker. Place it on a solid black background so it pops on the dark contact page.
```

---

## 5. Optional extras (not used on the page yet; good for social posts and future sections)

**`og-cover.png`** · Landscape. Link preview image.
```
Manga volume cover for link previews. The character half-body on the right third, arms crossed, with a laptop glowing on a desk in front of him and snowy mountains and a starry night sky behind. The left half stays empty dark screentone for a title I will add later. Speed lines radiate from behind him. A small white tag in the top-left corner reads exactly "VOL. 01".
```

**`logo-mark.png`** · Square · Transparent. Favicon and monogram.
```
A monogram logo: the letters "PS" in bold blocky manga lettering, black with a white outline, inside a circular black ink brush-stroke ring that is slightly rough and imperfect. One small crimson red dot sits at the top-right of the ring. It must stay readable at 32×32 pixels, so keep it simple and bold. Transparent background.
```

**Sound-effect stickers** · Square · Transparent. Make one per word: `sfx-deploy.png`, `sfx-ship-it.png`, `sfx-don.png`, `sfx-build.png`.
```
Manga sound-effect lettering that reads exactly "DEPLOY!" (spell it exactly). Explosive, jagged, slightly italic letters bursting outward, with white fill, thick black outline, a crimson red inner offset shadow and a spiky black impact burst behind the word. Transparent background.
```
(Swap "DEPLOY!" for "SHIP IT!", "DON!" and "BUILD!".)

**Reaction stickers** · Square. Make one per pose: `chibi-thinking.png`, `chibi-celebrate.png`, `chibi-debug.png`.
```
Same chibi sticker style as the waving one, white die-cut border on a solid black background. Pose: [thinking with a hand on his chin and a question mark of floating dots / jumping with both fists up and confetti / bravely fighting a tiny cartoon bug monster with a big wrench].
```

---

## Checklist

| File | Size | Transparent | Where it shows |
|---|---|---|---|
| hero-character.png | Portrait | ✅ | Hero, right side |
| logo-wordmark.png | Landscape | ✅ | Hero title (optional; live text is used otherwise) |
| hero-sky / -mountains-far / -mountains-near / -mist | Landscape | sky ❌, others ✅ | 3D hero layers (optional) |
| origin-1 … origin-4.png | Portrait | ❌ | Chapter 01 |
| kv-tisiops / kv-hims / kv-civicpulse.png | Landscape | ❌ | Chapter 03 + case-study pages |
| kv-classified.png | Landscape | ❌ | Ledger / Arena / Beacon case-study pages |
| chibi-wave.png | Square | ❌ (black bg) | Final page |

After adding files:
```bash
npm run build
```
