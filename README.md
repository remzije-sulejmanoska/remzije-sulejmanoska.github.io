# Personal Portfolio — Remzije Sulejmanoska

Personal academic/technical portfolio built with React (Vite) + Tailwind CSS.
Showcases publications, projects, and experience — deployed as a single
static site.

**Live at:** [remzije-sulejmanoska.github.io](https://remzije-sulejmanoska.github.io)

## Stack

React 18 (Vite), Tailwind CSS. No backend, no database — pure static site.

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Building for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deployment

Deployed to **GitHub Pages**, auto-built and published on every push to
`main` via `.github/workflows/deploy.yml` (GitHub Actions).

**One-time setup on GitHub** (already done for this repo):
1. Repo name must be exactly `<username>.github.io` for the root domain.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow builds and deploys automatically.

The site is any static host away from being portable — Vercel, Netlify, or
any other static host works too: just point it at `npm run build` and serve
the `dist/` folder.

## Content updates

All content lives in `src/components/`:
- `Hero.jsx` — headline, bio, contact links, stats
- `ResearchInterests.jsx` — research focus areas
- `Publications.jsx` — publications list (add DOI/paper links via the `link` field once published)
- `Projects.jsx` — featured project + other projects (add live demo URLs via the `demo` field)
- `Experience.jsx` — experience timeline & education
- `Contact.jsx` — footer / contact section

Edit the data arrays at the top of each file to update content — no other
code changes needed.
