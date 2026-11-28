# Dejan Ajdacic · Portfolio

Personal portfolio of a full-stack developer and AI/ML engineer.

**Stack:** Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS 4

## Features

- Home page with services, filterable projects, process, stack and about sections
- A case-study page for every project: problem, approach, architecture flow, features and success metrics
- Light, dark and system themes, saved per visitor, with no flash on load
- Command palette (`Ctrl K` / `⌘ K`) to jump to any section or project
- Scroll-driven reveal animations that respect `prefers-reduced-motion`
- SEO: per-page metadata, Open Graph image, JSON-LD, `sitemap.xml` and `robots.txt`
- Fully static: no server needed

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint       # type check
```

## Edit content

- Projects: `lib/projects.ts` (add `demo` and `repo` links when a project goes live and set `status: "Live"`)
- Services, process, stack, education: `lib/site.ts`
- Portrait: `public/dejan.jpg` · Social preview: `public/og.png`

## Deploy

**Vercel (recommended):** import this repository at vercel.com/new. No settings needed. Then set
`NEXT_PUBLIC_SITE_URL` to the final URL so the sitemap and social previews use it.

**GitHub Pages:** build with `NEXT_PUBLIC_BASE_PATH=/<repo-name>` and publish the `out` folder.
