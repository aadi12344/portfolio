# Personal Portfolio

A colorful, creative freelance portfolio built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Make it yours

Almost everything you'll want to change lives in **one file**:

- [`src/app/data.ts`](src/app/data.ts) — your name, tagline, email, social links, services, projects, and skills.

Other handy spots:

- **Your photo** — drop an image in `/public` and use it in `src/components/About.tsx` (replace the 👋 placeholder).
- **Contact form** — `src/components/Contact.tsx` currently opens the visitor's email app. To collect submissions automatically, plug in [Formspree](https://formspree.io), [Resend](https://resend.com), or a Next.js API route.
- **Colors** — tweak the gradient stops in `src/app/globals.css` (`.gradient-text`) and the Tailwind classes.

## Deploy

Push to GitHub and import the repo at [vercel.com](https://vercel.com) — zero config. Or run `npm run build && npm start`.
