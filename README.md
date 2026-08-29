# Nirav Kadiya — Portfolio v2

Modern Next.js + TypeScript + Tailwind CSS v4 + Framer Motion portfolio.

## Content basis
- Latest public LinkedIn information: the supplied profile is currently associated publicly with **Kobray** and shows recent Adobe Commerce learning: Adobe Commerce as a Cloud Service Foundations and Adobe Commerce Optimizer Foundations.
- Historical roles, certifications, skills and project details: supplied resume.
- The site intentionally does not publish private resume details such as DOB.
- AI is positioned as a current direction / capability focus, not as an invented list of past production projects.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm start
```

## Customize
- `data/profile.ts` — personal/profile content
- `data/projects.ts` — project data
- `components/portfolio.tsx` — UI
- `app/layout.tsx` — SEO

## Deploy
Push to GitHub, import the repository into Vercel, deploy, then add a custom domain in Vercel Project Settings → Domains.
