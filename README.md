# Klyrai

Landing page for **Klyrai**, an AI software studio building Claude-powered agents, automations and web apps.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Three.js · Lenis

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit

- **Brand name, domain, email:** `app/brand.ts`
- **Page content (services, process, FAQ…):** `app/page.tsx`
- **3D particle background:** `app/components/ParticleField.tsx`. Sections choose a shape with `data-scene` (`sphere`, `cube`, `knot`, `helix`, `galaxy`) and a position with `data-side` (`left`, `center`, `right`).
- **Colours and effects:** `app/globals.css`

## Deploy

Import this repository in Vercel (or Cloudflare Pages / Netlify). No environment variables are required. Optionally set `NEXT_PUBLIC_SITE_URL` to the production URL.
