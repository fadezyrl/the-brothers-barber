# The Brothers Barbershop

Editorial single-page site for The Brothers Barbershop, a barber collective. Studio photos live in `public/assets`. Business details are still placeholders until they are confirmed.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- GSAP for the hero intro
- Manrope and Oswald via `next/font`

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Layout

The home page follows `The Brothers Barbershop_ layout preview.html`:

- Sticky header with in-page navigation and a mobile menu
- Hero, about, services, work gallery, team, education, studio, tools, quote, and booking
- Haircut viewer dialog with previous/next
- Instagram link for booking until WhatsApp or a booking system is confirmed

Replace remaining placeholder prices, team names, and contact details in `lib/content.ts` when they are confirmed. Photo paths and alt text are also stored there.

## Environment

No environment variables are required for the current scaffold.
