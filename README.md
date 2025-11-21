# GTA VI Landing Page (React + Vite)

This project recreates a cinematic, animated landing page inspired by the GTA VI teaser. It is built with **React**, **Vite**, **Tailwind utilities**, and **GSAP** for orchestrated intro and parallax animations.

## Features

- **GSAP intro mask** that reveals the hero scene through the “VI” lettering.
- **Layered parallax hero** (sky, city background, neon typography, main character) with mouse-driven movement.
- **Fully responsive layout** defined in `src/index.css` with explicit breakpoints for:
  - Mobile (≤ 768px): stacked sections, reduced typography, character constrained within the viewport.
  - Tablet (769–1024px): balanced typography and character height, two-column second section.
  - Laptop/Desktop (1025–1440px): near-original hero scale with tuned character position.
  - Large & ultra-wide desktops (1441px+): upscaled typography/character sizing that keeps the composition centered without clipping.
- **Second section** with imagery, narrative copy, and a CTA button styled for readability across devices.

## Getting Started

```bash
pnpm install   # or npm install / yarn
pnpm dev       # starts Vite dev server with HMR
pnpm build     # bundles for production
pnpm preview   # previews the production build locally
```

## Key Files

- `src/App.jsx`: GSAP timelines, hero composition, and content layout.
- `src/index.css`: Global resets plus all responsive and layout-specific styling.
- `public/*.png`: Hero layers (sky, background, character, console logos).

## Customizing

- Swap hero assets by replacing the PNGs in `public/`.
- Adjust animation timings or target values in the GSAP calls inside `App.jsx`.
- Fine-tune breakpoints or typography by editing the corresponding media queries and clamp values in `index.css`.

## Notes

- Tailwind is imported for utility classes, but most responsive logic lives in plain CSS for fine-grained control.
- The intro mask removes itself (`document.querySelector(".svg").remove()`) once the GSAP timeline finishes; ensure assets stay in `public/` so Vite can serve them correctly.
