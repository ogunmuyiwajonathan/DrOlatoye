# AGENTS.md — Dr. Olatoye Site

## Tech Stack
- React 19 + Vite 8 (App Router), plain JSX (no TypeScript)
- Tailwind v4 via `@tailwindcss/vite` plugin — `@import "tailwindcss"` in CSS, NO postcss.config.js, NO tailwind.config.js
- react-icons (Font Awesome: `import { FaName } from 'react-icons/fa'`)
- oxlint for linting (no ESLint)
- No test framework configured

## Commands
- `npm run dev` — start Vite dev server (localhost:5173)
- `npm run build` — production build to `dist/`
- `npm run lint` — oxlint (config: .oxlintrc.json)
- No `npm test` or `npm run typecheck` available

## Project Structure
- Entry: `src/main.jsx` → `src/App.jsx` → components in `src/components/`
- Images: `public/images/` (referenced as `/images/filename.png` in JSX)
- Design references: `../Reference/` (parent directory, for UI matching)

## Key Constants (hardcoded in Footer.jsx)
- WhatsApp Primary: `https://wa.me/2348054104962`
- WhatsApp Secondary: `https://wa.me/2347032288611`
- Permanent link: `www.DrOlatoye.com`

## Brand Colors
- Navy: `#02254b` (CTA strip background)
- Green: `#2E7D32` (contact section background)
- Yellow: `#eab308` or `text-yellow-400` for accents

## Layout Patterns
- Responsive: mobile-first, `hidden lg:flex` / `lg:hidden` for desktop vs mobile sections
- Footer sections (top to bottom): Testimonials (white) → Contact Me (green `#2E7D32`) → CTA Strip (blue `#02254b`)

## Known Gaps / Upcoming
- Landing page hero + stats bar not yet built
- Google Fonts (Poppins + Inter) not yet configured in index.html
- Testimonials section not yet built
