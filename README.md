# Portfolio

Personal portfolio site for Abiy Biru, built with React, TypeScript, Tailwind CSS, and Framer Motion.

**Live:** https://portfolio-indol-eta-21.vercel.app

The site is fully static: there's no backend or database. All content (projects, experience, open-source contributions) lives in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file and redeploy to update the site.

## Features

- Sections: profile, about, skills, experience, open source, projects
- Light/dark mode plus Matrix and Cyberpunk themes
- Downloadable resume (`public/resume/resume.pdf`)
- Optional Google Analytics 4 (set `VITE_GA_TRACKING_ID`; see [ANALYTICS_SETUP.md](ANALYTICS_SETUP.md))

## Running locally

Requires Node.js 22+.

```bash
git clone https://github.com/Orion777-cmd/portfolio.git
cd portfolio
npm install
npm run dev
```

Build for production with `npm run build`; the output goes to `dist/`.

## Project structure

```
src/
├── components/   # Header, profile, about, skills, experience, open source, projects
├── context/      # Theme context
├── data/         # Site content
└── lib/          # Analytics helpers
```

Deployed on Vercel (see `vercel.json`).
