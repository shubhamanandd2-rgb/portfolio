# Shubham Anand — Portfolio

A responsive, single-page personal portfolio built with Next.js App Router, React, TypeScript, Sass, and GSAP. The visual direction pairs warm editorial paper, forest-green fields, expressive type, and real supplied photographs.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and deploy

```bash
npm run build
```

The deployable static website is generated in `out/`. Upload that folder to a static host such as Vercel, Netlify, or GitHub Pages.

## Add the production URL

The portfolio has no public domain yet. After choosing one, generate the XML sitemap and the sitemap reference in `robots.txt`:

```bash
npm run seo -- https://your-real-domain.example
```

Set the same URL while building to add the canonical URL to page metadata:

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://your-real-domain.example"
npm run build
```

The generator rejects placeholder URLs only by convention; use the real HTTPS host before deployment. Do not publish the site with a guessed canonical URL.

## Content notes

- Project descriptions are based on the supplied profile and résumé.
- The three project covers are drawn with CSS and labeled as editorial illustrations. They are not presented as project screenshots.
- No project outcomes, metrics, employers, or employment dates have been invented.
- The photographs and résumé in `public/` were supplied for this portfolio.
