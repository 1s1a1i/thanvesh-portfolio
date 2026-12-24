# THANVESH Portfolio

Personal portfolio of Y. Sai Thanvesh, built with React, TypeScript, Vite, Tailwind CSS, Three.js (React Three Fiber), and Framer Motion.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: add a Formspree endpoint
npm run dev
```

## Build

```bash
npm run build     # type-check + production build to dist/
npm run preview   # serve the build locally
```

## Update content

- `src/data/personal.ts`: profile, links, resume file, SEO text
- `src/data/projects.ts`: project cards and detail pages (add links only when verified)
- `src/data/skills.ts`, `src/data/education.ts`: skills, experience, education, certifications
- `public/resume/`: resume PDF (set `resumeFile` in `personal.ts`, or set it to `null` to hide the button)
- `public/projects/`: project cover images
- `public/certificates/`: certificate images (reference them in `education.ts`)

## Contact form

Set `VITE_FORMSPREE_ENDPOINT` in `.env.local` locally, and in Vercel under Project Settings > Environment Variables. Without it, the form opens the visitor's email app and does not claim a message was sent.

## Deploy to GitHub and Vercel

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/1s1a1i/thanvesh-portfolio.git
git push -u origin main
```

Then import the repository in Vercel. The settings are in `vercel.json`: framework Vite, build `npm run build`, output `dist`, install `npm install`, with a rewrite to `index.html` for client routes.
