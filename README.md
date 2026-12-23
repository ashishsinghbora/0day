# Ashish Singh Bora — Personal Engineering Portfolio

A fast, static-first personal portfolio built with **Astro**, **TypeScript**, and **Tailwind CSS v4** (minimal vanilla TypeScript interactions, zero React/Next.js/backend runtime).

Visual design takes inspiration from dark-obsidian editorial layouts with sharp `0px` architectural cards, crimson accent hairlines, `Space Grotesk` + `JetBrains Mono` typography, a hanging monogram badge, slide-over drawer navigation, and subtle ambient glows—all with original code, structure, and verified content.

---

## Features

- **Home (`/`):** Asymmetric hero split with display headline, configurable portrait/monogram, availability pill, 3 engineering pillars, current focus strip, verified public snapshot metrics, About/Education/Credentials, Technical Stack (no fake proficiency percentages), 6 Featured Projects, 3 verified Medium articles, 3 local Markdown write-ups, `StellarResearch` open-source highlights, and Contact links.
- **Projects (`/projects`):** Complete index separating **original public repositories**, **StellarResearch organization repos**, and **forks**, with live client-side search and category/origin filters.
- **Articles (`/articles`):** Platform tabs for **Medium** (verified via public RSS) and **LinkedIn** (titles from LinkVault `profile.json`, clearly marked where individual Pulse URLs need manual confirmation).
- **Technical Write-Ups (`/writing` & `/writing/[slug]`):** Local Astro Content Collection Markdown notes referencing real commits and PRs.
- **SEO & Accessibility:** Canonical URLs, Open Graph & Twitter metadata, JSON-LD `Person`/`WebSite`, `@astrojs/sitemap`, `public/robots.txt`, SVG favicon/OG card, skip link, keyboard-accessible slide-over drawer (`Escape` closes), and `prefers-reduced-motion` support.
- **Custom 404 (`/404`).**

---

## Project Structure

```text
ashish-portfolio/
├── public/
│   ├── favicon.svg             # AB monogram favicon
│   ├── og-image.svg            # Social preview card
│   └── robots.txt              # Crawler directives + sitemap pointer
├── scripts/
│   └── refresh-github.mjs      # Optional build-time GitHub/Medium snapshot updater
├── src/
│   ├── components/             # ArticleCard, Footer, Icon, Navigation, ProjectCard, SectionHeading
│   ├── content/writing/        # Local Markdown technical write-ups
│   ├── data/                   # Centralized editable config:
│   │   ├── profile.ts          # Name, bio, education, credentials, avatarPath, email, org
│   │   ├── social.ts           # GitHub, LinkedIn, Medium, ORCID, YouTube
│   │   ├── skills.ts           # Evidence-backed skill groups (no % bars)
│   │   ├── projects.ts         # Original, org, and forked repo directory
│   │   ├── articles.ts         # Medium (verified) + LinkedIn entries
│   │   └── github-snapshot.json# Static snapshot refreshed via npm run refresh:data
│   ├── layouts/BaseLayout.astro
│   ├── pages/                  # index, projects, articles, writing/[slug], 404
│   ├── styles/global.css       # Tailwind v4 @theme tokens & editorial styles
│   └── content.config.ts       # Astro Content Collection schema
├── astro.config.mjs            # Static output, SITE_URL / BASE_PATH, sitemap
├── tsconfig.json
└── package.json
```

---

## Local Development

### Prerequisites
- Node.js `20+` (or `22+`)
- npm

```bash
npm install
npm run dev       # Starts local dev server (default http://localhost:4321)
npm run check     # Runs Astro & TypeScript checks
npm run build     # Builds static output into dist/
npm run preview   # Previews dist/ locally
```

### Refreshing Public GitHub / Medium Snapshot

```bash
npm run refresh:data
```

Uses public GitHub REST pagination (`users/ashishsinghbora/repos`, `orgs/StellarResearch/repos`) and `https://medium.com/feed/@ashishsinghbora`. Fails gracefully without overwriting existing data if offline or rate-limited. Never commits secrets into client-side JS.

---

## Updating Content Centrally

- **Profile, email, or portrait photo:** Edit `src/data/profile.ts` (drop your image at `public/avatar.jpg` and set `avatarPath: '/avatar.jpg'`).
- **Social links:** Edit `src/data/social.ts`.
- **Projects:** Edit `src/data/projects.ts`.
- **LinkedIn / Medium articles:** Edit `src/data/articles.ts` (paste individual LinkedIn Pulse URLs as needed).
- **Technical notes:** Add a `.md` file under `src/content/writing/` following the schema in `src/content.config.ts`.
- **Canonical URL / base path:** Set `SITE_URL` and `BASE_PATH` env vars (or edit defaults in `astro.config.mjs`).

---

## Deployment

### GitHub Pages
1. Set `SITE_URL` (e.g. `https://ashishsinghbora.github.io`) and `BASE_PATH` (e.g. `/` for user site or `/repo-name/` for project site).
2. Add a GitHub Actions workflow using `withastro/action@v3` or run `npm ci && npm run build` and upload `dist/` via `actions/upload-pages-artifact@v3` + `actions/deploy-pages@v4`.

### Cloudflare Pages
1. Connect the repository in Cloudflare Pages.
2. **Build command:** `npm run build`
3. **Build output directory:** `dist`
4. **Environment variable:** `SITE_URL=https://your-domain.example`

*(Do not deploy without reviewing `src/data/profile.ts` for your preferred email and avatar.)*
