# The Brothers Barbershop

Editorial single-page site for The Brothers Barbershop, a barber collective in Bogatić, Serbia. The site is in Serbian. Studio photos live in `public/assets`. Team names, contact details, and starting prices live in `lib/content.ts`.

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
- Client review carousel with previous/next on desktop and mobile
- Instagram link for booking until WhatsApp or a booking system is confirmed

Photo paths, team names, and prices live in `lib/content.ts`. Serbian copy and alt text live in `lib/i18n.ts`.

## Environment

No environment variables are required for the current scaffold.
