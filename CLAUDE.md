# CLAUDE.md

## Project Purpose

Website for **office339** — a practice that started in Shanghai (2006) and is now based in Tokachi, Hokkaido. The site presents Practice (projects), Research & Experiments, Chronology, About and Contact. Production URL: https://www.office339.com

This branch (`local/editorial-*`) is the editorial redesign. It replaces the earlier portfolio implementation (data/projects.json + Tailwind components).

## Tech Stack

- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript (strict mode)
- **Styling:** one stylesheet, `src/app/globals.css` (generated from the approved prototype; do not edit by hand — its header comment lists the two deliberate differences from the prototype). **Tailwind is not used and is not installed.** There is no PostCSS config.
- **Fonts:** Source Serif 4, Noto Serif JP, IBM Plex Sans JP (and a small Noto Serif SC subset) — loaded from Google Fonts with `<link>` in `layout.tsx`
- **Images:** `next/image` with explicit `width` / `height` / `sizes`
- **Analytics:** Google Analytics (G-X8WPVNPQR9) — loaded only in release builds
- **SEO:** `sitemap.ts`, `robots.ts`, per-page metadata (canonical, OpenGraph, Twitter)
- **No test framework, no CMS, no database**

## Commands

- `npm run dev` — development server
- `npm run build` — production build (runs `scripts/check-public.mjs` first)
- `npm run typecheck` — `tsc --noEmit`
- `npm start` — production server
- `npm run lint` — ESLint 9 (flat config, `eslint.config.mjs`, `eslint-config-next` pinned to the Next.js version). Expected result: 0 errors, 2 warnings (`no-page-custom-font` for the Google Fonts links in `layout.tsx`). ESLint 10 is not usable yet: the plugins bundled in `eslint-config-next` only accept ESLint 9.

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout: metadata base, fonts, SiteShell, GA (release only)
│   ├── page.tsx                   # Home
│   ├── about/ chronology/ contact/ research/   # Static pages
│   ├── projects/[slug]/page.tsx   # Practice detail (9 slugs, dynamicParams = false)
│   ├── research/[slug]/page.tsx   # Research detail (5 slugs, dynamicParams = false)
│   ├── not-found.tsx
│   ├── sitemap.ts / robots.ts
│   └── globals.css                # The whole stylesheet
├── components/
│   ├── Tree.tsx                   # Server component: renders a page's content tree
│   └── SiteShell.tsx              # The only client component: header, menu dialog, footer, focus handling
├── content/                       # Page content as JSON trees (generated — see below)
│   ├── index.ts
│   ├── pages/ practice/ research/
└── lib/
    └── content.ts                 # Types, SITE_URL, IS_RELEASE, page lookup, pageMetadata()
public/images/
├── practice/                      # 23 approved photographs (originals)
├── logo.png
└── og-default.png                 # Default OG image (logo only)
scripts/
├── check-public.mjs               # Fails the build if public/ differs from the manifest
└── public-manifest.json           # Allowed files in public/ with SHA-256
```

## Architecture

**Data flow:** `src/content/**/*.json` → `src/lib/content.ts` → page → `<Tree>`

- Each JSON file is one page: `{ path, title, description, ogImage, tree }`. `tree` is the page's markup as nested `{ t, a, s, c }` nodes (tag, attributes, style, children).
- `Tree` renders the nodes. `<img>` becomes `next/image`; internal `<a>` becomes `next/link`.
- **The content JSON and `globals.css` are generated** from the approved design prototype, outside this repository. Do not hand-edit text, photo order or credits here: they are approved content. Change them in the source and regenerate.
- Dynamic routes only serve slugs present in `src/content` (`dynamicParams = false`); anything else is 404.

**Old URLs:** `next.config.ts` → `redirects()` (all 307 for now).

**Release switch:** `OFFICE339_RELEASE=1` at build time.
- Not set (default, local, preview): `noindex, nofollow` meta, `X-Robots-Tag` header, `robots.txt` disallows everything, no analytics.
- Set (production only): indexable, `robots.txt` allows and points to the sitemap, analytics loaded.

## Rules

- **`public/` is an allowlist.** Only files listed in `scripts/public-manifest.json` may be there; the build stops otherwise. Do not add photographs, documents or other assets without approval — anything in `public/` is reachable by URL even if nothing links to it.
- Never commit internal ledgers, rights notes, unapproved photographs or review notes.
- Canonical host is `https://www.office339.com` (`SITE_URL`). Use it for canonical, OG, sitemap.
- Keep `SiteShell` the only client component unless hooks are really needed elsewhere.
- TypeScript strict, no `any`. Use the `@/` alias for imports from `src/`.
- Run `npm run build` and `npm run typecheck` before committing.
- Do not push, open PRs, deploy, or change Vercel settings without explicit approval.
