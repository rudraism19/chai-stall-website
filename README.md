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
