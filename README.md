# Chai Adda — Chai Stall Website

A responsive, warm editorial-style website concept for an Indian neighbourhood chai tapri.

## Visual direction
- **Bree Serif** for expressive, signboard-inspired headlines.
- **DM Sans** for readable UI, body copy and prices.
- **Kalam** for handwritten tapri-style notes.
- Chai cream, tea brown, masala orange and muted sage palette.

## Features
- Responsive navigation with mobile menu
- Animated marquee and steaming-cup illustration
- Interactive chai / quick-bites menu tabs
- Story, tapri promise, gallery and visit sections
- WhatsApp CTA links
- Reduced-motion support and semantic sections

## Tech
Vite · React · TypeScript · Tailwind CSS · Framer Motion dependency · Lucide React

## Run locally
```bash
npm install
npm run dev
```

Production build:
```bash
npm run build
npm run preview
```

## Before publishing
Update the sample menu and prices in `src/data/menu.ts`. In `src/App.tsx`, replace the demo WhatsApp number (`919876543210`), stall address, phone, opening hours, directions link and social links. The current brand name “Chai Adda” is a design placeholder. Replace the Unsplash demo images with the stall's own photography for a final branded result.

## Deploy
Import this repository into Vercel. Use the default Vite settings and deploy.


## Experimental motion and visual layer

This version adds a Basement Studio-inspired editorial treatment, oversized Hindi/Devanagari typography, Lenis smooth scrolling, a warm Shader Gradient canvas, and optional Unicorn Studio and Rive embeds.

### Install and run
```bash
npm install
npm run dev
npm run build
```

### Optional Unicorn Studio scene
1. Publish a scene in Unicorn Studio.
2. Copy its project embed ID.
3. Put it in `.env` as `VITE_UNICORN_PROJECT_ID=your_project_id`.

The official React integration is provided by the `unicornstudio` package. The page uses a no-scene fallback until a project ID is supplied.

### Optional Rive animation
1. Export a `.riv` animation from Rive.
2. Place it at `public/animations/chai-cup.riv`.
3. Set `VITE_RIVE_SRC=/animations/chai-cup.riv` in `.env`.

Rive and Unicorn scenes are optional so the site remains buildable without user-created scene assets. The Shader Gradient runs as the built-in animated hero backdrop. The oversized Hindi copy uses Noto Serif Devanagari.


## Dependency installation troubleshooting

If TypeScript reports `Cannot find module 'lenis'`, `@rive-app/react-canvas`, `@shadergradient/react`, or `unicornstudio/react`, the dependencies have not been installed in the local checkout yet. Pull the latest `main` branch and run:

```bash
git pull origin main
npm install
npm run build
```

If the packages were previously installed against an older manifest, close the dev server, remove `node_modules` and `package-lock.json`, then run `npm install` again. Do not run `npm run build` before the install completes.
