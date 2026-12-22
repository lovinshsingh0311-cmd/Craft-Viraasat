# CraftViraasat (क्राफ्ट विरासत)

> A digital sanctuary dedicated to preserving, celebrating, and verifying the timeless handcraft traditions of Uttar Pradesh, India.

CraftViraasat connects centuries-old craft heritage with contemporary digital experiences. From GI-tagged Banarasi brocades and Lucknowi Chikankari to Kannauj attar and Moradabad brassware, the platform offers an immersive editorial journey featuring master artisans, interactive exhibitions, an AI authenticity verifier, and a curated craft marketplace.



## LIVE LINK
[Click To Visit](https://craft-viraasat.vercel.app/)

---

## Highlights & Features

- **Cinematic Exhibition**:
  - Full-screen archival video loops and photography celebrating master weavers and craftsmen.
  - Curated discovery across prominent heritage crafts (Banarasi Silk, Chikankari, Moradabad Brassware, Firozabad Glass, Gorakhpur Terracotta, Kannauj Perfumery, and regional woodcraft).

- **Simulated AI Authenticity Verifier & Digital Passports**:
  - A 5-stage deterministic provenance verification demo analyzing weave density, motif geometry, and GI compliance.
  - Shareable Digital Craft Passports featuring provenance timelines, craft specifications, and cryptographic demonstration badges (`ODOP-VAR-2026-88421`).

- **Curated Craft Marketplace**:
  - 18 artisanal showcase pieces across 6 regional studios.
  - Multi-dimensional filtering by craft category, GI status, handcrafted grade, and price.
  - In-session shopping cart, instant quick-view modals, and artisan attribution disclosures.

- **Artisan Stories & Studio Profiles**:
  - Dedicated profiles honoring generational master craftspeople, their heritage lineages, techniques, and sustainable materials.

- **Self-Contained Media Assets**:
  - Archival photography and the looping weaving video are embedded directly inside the repository (`src/assets/`), ensuring offline portability when downloaded or synced to GitHub.

---

## Tech Stack

- **Framework**: [TanStack Start v1](https://tanstack.com/start/latest) (Full-stack React 19 framework with SSR/SSG capabilities)
- **Routing**: TanStack Router (File-based route architecture in `src/routes/`)
- **Styling**: Tailwind CSS v4 with custom semantic design tokens (`src/styles.css`)
- **Motion & Interaction**: Motion (Framer Motion) with dedicated easing curves and tokens
- **Icons & UI Primitives**: Lucide React, Radix UI primitives, Sonner notifications
- **Build Tool**: Vite 7
- **Runtime / Package Manager**: Bun / Node.js (v20+)


## Writer
Lovinsh Singh

---

## Project Structure

```text
├── src/
│   ├── assets/              # Local images and weaving video files
│   │   ├── images/          # Craft and studio photography (.webp)
│   │   └── videos/          # Hero looping video (.mp4)
│   ├── animations/          # Motion tokens, durations, and easing curves
│   ├── components/
│   │   ├── common/          # Shared components (ImageFrame, Passports, Cart)
│   │   ├── layout/          # Header, footer, navigation overlays
│   │   ├── motion/          # Motion primitives (FadeIn, RevealSection, etc.)
│   │   ├── sections/        # Homepage and narrative feature sections
│   │   └── ui/              # Base UI components
│   ├── data/                # Typed crafts, marketplace, and navigation data
│   ├── hooks/               # Commerce and theme contexts
│   ├── lib/                 # Authenticity simulation & utility helpers
│   ├── routes/              # TanStack Start file-based pages
│   │   ├── index.tsx        # Homepage (Hero, Exhibition, Verifier)
│   │   ├── marketplace.tsx  # Product collection & catalog
│   │   ├── product.$slug.tsx# Product story & purchase review
│   │   ├── artisans.index.tsx # Directory of artisan studios
│   │   ├── artisans.$slug.tsx # Artisan biography and portfolio
│   │   ├── passports.$passportId.tsx # Shareable Digital Passport
│   │   └── about.tsx        # Cultural statement & contact info
│   └── styles.css           # Global tokens and dark-mode defaults
├── public/                  # Public assets, favicon, and robots.txt
└── package.json


