# ApexOra Growth Agency — Website

Premium Next.js 15 (App Router) website for ApexOra Growth Agency.

## Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react icons

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Deploy

Push to a Git repo and import into Vercel — no configuration changes needed.
Note: the build fetches Sora & Inter from Google Fonts via `next/font/google`,
which requires outbound network access during the build (available by default
on Vercel).

## Structure

```
app/                 routes (home, services, portfolio, case-studies, about, contact)
components/          shared UI (Navbar, Footer, Loader, etc.)
components/home/     homepage section components
lib/data.ts          all site content/data (services, projects, testimonials, FAQs)
```

## Customizing

- Brand colors: `tailwind.config.ts` (`navy`, `royal`, `accent`, `mist`)
- Copy & data: `lib/data.ts`
- Logo: `components/Logo.tsx` (replace the inline SVG with your uploaded logo asset)
