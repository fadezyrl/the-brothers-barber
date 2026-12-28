# The Brothers Barbershop

Editorial single-page site for The Brothers Barbershop, a professional barbershop in Smederevo, Serbia, working since 2004. The site is in Serbian.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- GSAP for the hero intro and scroll reveals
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

The home page section order is:

- Header
- Hero, Bratstvo, Radovi, Usluge, Tim, Studio, Edukacija, Nagrade i priznanja, Utisci, Zakazivanje
- Footer
- Haircut viewer dialog with previous/next
- Client review carousel with previous/next on desktop and mobile

Verified facts currently used on the site: establishment year 2004, Smederevo location, two-brother ownership, professional barbering, Look & Learn sessions, practical workshops, and Barber Flow Maribor.

Placeholder content lives in `lib/content.ts` and `lib/i18n.ts`. Replace sample services, team names, awards, reviews, phone, opening hours, and `bookingAppUrl` when the client confirms those details. Studio videos live at `/assets/videos/interior.mp4` and `/assets/videos/studio.mp4`.

## Environment

No environment variables are required for the current scaffold.
