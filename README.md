# Dinuka Prabhath — Portfolio

Personal portfolio of **Dinuka Prabhath**, Software Engineering undergraduate at LNBTI — Japanese IT University.

Hand-built with plain **HTML, CSS and vanilla JavaScript** — no framework, no build step — and hosted on **Vercel**.

## Highlights

- Ink + lime design system with light / dark theme (remembers your choice)
- Project case studies with real screenshots, thumbnail switcher and a full-screen lightbox (keyboard + swipe)
- Project filters (Web / Desktop / AI & data)
- `Ctrl` + `K` (or `/`) command palette to jump to any section, project or action
- Scroll-reveal, spotlight cards, count-up stats, tilting portrait — all disabled for `prefers-reduced-motion`
- Optimised WebP images (~1.7 MB for 40 screenshots), SEO + Open Graph tags, security headers via `vercel.json`

## Structure

```
index.html        page markup
styles.css        design system + layout
main.js           project / skills / timeline data and interactions
assets/img/       screenshots (one folder per project) + portrait
assets/og.png     social share image
vercel.json       caching + security headers
```

To add or edit a project, change the `PROJECTS` array at the top of `main.js` and drop its screenshots into `assets/img/<project-id>/`.

## Run locally

```bash
python -m http.server 5173
# open http://localhost:5173
```

## Deploy

Import this repository in Vercel (framework preset: **Other**, no build command, output directory `.`), or run `npx vercel --prod`.
