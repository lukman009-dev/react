# Lukman Mussa — Portfolio

A single-page portfolio built with React + Vite, styled with a
blueprint/schematic visual identity (grid background, sheet numbering,
dashed annotation lines) to fit a developer's site.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## What to edit before publishing

- `src/components/Contact.jsx` — replace the placeholder email/GitHub/LinkedIn
  links (currently `example.com`) with your real ones.
- `src/components/Projects.jsx` — replace each project's `link` with the real
  GitHub repo or live demo URL.
- `src/components/Skills.jsx` — adjust the skill groups/items to match your
  actual stack.
- `src/components/About.jsx` — tweak the bio text if you want more detail.

## Structure

```
src/
  main.jsx
  App.jsx              - assembles all sections
  components/
    NavBar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Contact.jsx
    Footer.jsx
  index.css
```

## Build for production

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages.
