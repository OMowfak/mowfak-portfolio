# Omar Mowfak — Portfolio

My product design portfolio, rebuilt from the Framer site as a Next.js + Tailwind CSS project.

## Run it

You need [Node.js 20+](https://nodejs.org).

```bash
npm install
npm run images   # one-time: copies all images from Framer's CDN into public/images
npm run dev      # http://localhost:3000
```

`npm run images` is optional — without it, images load straight from `framerusercontent.com`.
Run it before you stop paying for / delete the Framer project, then commit `public/images`.

## Edit content

Everything you'd change lives in `src/data/`:

| File | What's in it |
| --- | --- |
| `projects.ts` | Case studies: text, services, and the 5 images per project |
| `services.ts` | The six services and their details |
| `site.ts` | Name, links, contact info, achievements, “worked with” list, experience |

To add a project, copy one entry in `projects.ts`, change the `slug`, and drop your images in
`public/images/` (then use `"/images/your-file.png"` as the image path).

## Pages

- `/` — hero, featured projects, achievements, about teaser, worked with
- `/projects` and `/projects/[slug]` — all case studies
- `/services` — tabbed services
- `/about` — bio, experience, call to action
- `/contact` — form (opens the visitor's email app pre-filled) and contact cards

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — no settings needed.
Set `NEXT_PUBLIC_SITE_URL` to your domain so `sitemap.xml` uses it.

## Stack

Next.js (App Router, static export of every page), React, Tailwind CSS v4, Inter + Audiowide via Fontsource.
