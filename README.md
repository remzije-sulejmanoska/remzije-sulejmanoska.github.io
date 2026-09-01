# Personal Portfolio — Remzije Sulejmanoska

Personal academic/technical portfolio built with React (Vite) + Tailwind CSS.
Showcases publications, projects, and experience — deployed as a single static site.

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

Deployed on Vercel. Any static host (Vercel, Netlify, GitHub Pages) works —
just point it at `npm run build` and serve the `dist/` folder.

## Content updates

All content lives in `src/components/`:
- `Hero.jsx` — headline, bio, contact links
- `Publications.jsx` — publications list
- `Projects.jsx` — projects list
- `Experience.jsx` — experience & education
- `Contact.jsx` — footer / contact section

Edit the data arrays at the top of each file to update content.
