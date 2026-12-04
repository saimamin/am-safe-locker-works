# AM Safe & Locker Works — Motion Website Reference Prompt

Adapted from a public motion-site reference pattern, re-pointed for this business.

## Purpose
Build a single-file, four-section landing page for **AM Safe & Locker Works**, a manufacturer of bank security equipment in Gujranwala, Pakistan.

Its products include:
- Heavy duty bank lockers / locker cabinets
- Cash safes and heavy duty cash vaults
- Strong room doors and vaults
- Fireproof safes / fireproof steel lockers
- Office steel furniture / almirahs / racks

The page should feel like the reference: premium, industrial, motion-first, safe and serious, with an accent of energy.

## Brand copy and direction
- Brand: **AM Safe & Locker Works**
- Tagline: **Secure | Reliable | Trusted**
- Hero eyebrow: **Gujranwala · ISO 9001:2008 · In-house lock shop**
- Hero title: **Security you can trust, built to last.**
- Hero accent colour: ember orange.
- Hero secondary copy: manufacturer of bank locker cabinets, cash safes, strong room doors, fireproof safes and office steel furniture.

## Assets and fonts
- Use brand assets already supplied for this project: the PDF collage, SVG product illustrations, `/assets/logo.svg`.
- Accept product imagery supplied by the business as transparent pack images at the required resolution.
- Fonts: self-hosted or Google Fonts:
  - Display: **Archivo Black**, weight 400.
  - UI: **Inter**, weights 100–900.
  - Captions: **DM Mono**, weights 400 and 500.
- Every font uses `font-display: swap`.

## Design tokens
- Ink: `#101f3d`
- Cream: `#f6f5f2`
- Deep navy: `#08132a`
- Ember accent: `#ff5b1f`
- Ease token: `cubic-bezier(0.22, 0.8, 0.24, 1)`.

## Layout units
- Hero unit: `min(100vw / 1440, 100vh / 900)`.
- Section width unit: `100vw / 1440`.
- Section 2 uses a fixed frame scaled to viewport.

## Layering
- One WebGL canvas for all 3D packs, first element in `<body>`, `position: fixed; inset: 0; z-index: 2; pointer-events: none`.
- Hero title, next button, autoplay: `z-index: 60`.
- Nav: `z-index: 50`.
- Intro overlay: `z-index: 100`.
- Section 2 front layer: `position: fixed; z-index: 3`.

## Section 1 — Hero carousel (`#safes`)
- Hero background takes the active product’s colour.
- 3D packs arc across the hero.
- Centre pack is the hero product; others orbit.
- Colour changes reveal as a feathered circle from behind the centre pack.
- Title letter-rise/fade, counter, next button, autoplay.
- Autoplay default: on, advances every 3200 ms; off under reduced motion.
- Start on the hero product (for this build: the heavy duty cash safe with fingerprint lock).

## Section 2 — Inside / product journey (`#inside`)
- 500vh pinned section.
- Steps:
  - Step 1: Real protection, first.
  - Step 2: Precision lock built in-house.
  - Step 3: Heavy duty construction.
  - Step 4: The specific product’s journey / custom build.
- Pack flips with a soft sine ease.
- Storm of feature pieces once.

## Section 3 — Shop (`#shop`)
- Cream background.
- Headline: grab a product.
- Cards with 3D tilt, press squash, plus button, fly-to-cart.

## Section 4 — Builder / custom solution (`#range`)
- Three slots, glow, thumbnails, buy button, fly-to-cart, starts full.

## Nav
- Fixed pill nav, active-section highlighting, cart badge, “First dibs” style accent, mobile bottom bar.

## Phone, reduced motion and acceptance
- Same as the reference: phone layouts, reduced-motion behaviour, smooth scroll, no horizontal scroll, no overlap/cut-off at key sizes, fonts loaded, only approved asset hosts.

## Acceptance checklist
1. Intro plays, skip works, hero enters with packs sweeping in.
2. Arc packs, drag, click, next, autoplay.
3. Scroll lifts centre pack; colour circle, title, counter.
4. Flip steps.
5. Storm.
6. Shop card landing and builder.
7. Fly-to-cart.
8. No horizontal scroll at key sizes.
9. Reduced motion behaves.
10. Fonts/asset hosts correct.
