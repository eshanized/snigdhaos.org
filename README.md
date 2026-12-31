# Snigdha OS Official Website

The official static website for [Snigdha OS](https://snigdhaos.org/), built with **Nuxt 4**, **Vue 3**, **TypeScript**, **Tailwind CSS v4**, **Nuxt UI v4**, **Nuxt Content v3**, and **Motion for Vue (`motion-v`)**.

Designed for deployment on **GitLab Pages** with zero backend server requirements and zero third-party tracking scripts.

---

## Technology stack

- **Framework:** Nuxt 4 (`compatibilityVersion: 4`), Vue 3 (`<script setup lang="ts">`), strict TypeScript
- **Styling:** Tailwind CSS v4 + custom design tokens (`app/assets/css/main.css`) derived from the official Snigdha OS brandmark (`#6495ED`) and Plasma 6 Dark Obsidian / Light Pearl palettes
- **UI Primitives:** Nuxt UI v4 (`UApp`, auto-registered `@nuxtjs/color-mode`)
- **Typography:** Self-hosted variable fonts via `@fontsource-variable/instrument-sans` and `@fontsource-variable/jetbrains-mono`
- **Icons:** `lucide-vue-next`
- **Motion:** `motion-v/nuxt` with `<MotionConfig reduced-motion="user">`
- **Content:** Nuxt Content v3 (`content.config.ts` Zod schemas for Journal articles, Guides, and FAQs)
- **SEO:** `@nuxtjs/sitemap`, `@nuxtjs/robots`, canonical URLs, Open Graph/Twitter meta tags, and JSON-LD structured data (`Organization`, `SoftwareApplication`, `Article`, `BreadcrumbList`)
- **Testing & QA:** Vitest unit tests, ESLint (`@nuxt/eslint`), `nuxt typecheck`, and a prerendered internal link checker

---

## Getting started

### Prerequisites

- Node.js `>=22` (LTS recommended)
- `pnpm`

### Installation

```bash
pnpm install
```

### Development

```bash
NUXT_TELEMETRY_DISABLED=1 pnpm dev
```

### Production build & static generation

```bash
NUXT_TELEMETRY_DISABLED=1 pnpm run generate
pnpm run preview
```

Generated static files are written to `.output/public`.

---

## GitLab data synchronization

The website reads public organization metadata from a typed build-time snapshot at [`app/data/gitlab.json`](app/data/gitlab.json) so visitors never trigger live GitLab API calls from the browser.

To refresh the snapshot manually:

```bash
pnpm run sync:gitlab
```

How [`scripts/sync-gitlab-data.ts`](scripts/sync-gitlab-data.ts) works:

1. Resolves group metadata for `SnigdhaOS` (verified ID `146917592`).
2. Fetches all active, non-archived subgroup projects with pagination and excludes `deletion_scheduled` entries.
3. Throttles requests and backs off on HTTP `429` (`Retry-After`).
4. Fetches public release records for distribution and tooling repositories.
5. Validates the normalized payload with Zod.
6. Preserves the last known good `app/data/gitlab.json` if GitLab is temporarily unavailable.

No private access token is required.

---

## Content authoring

Editorial content lives inside `content/` and is validated against `content.config.ts`:

- **Journal articles:** add a `.md` file in `content/journal/` with frontmatter (`title`, `description`, `date`, `category`, `author`, `readingTime`, `featured`, `tags`).
- **Website guides:** add a `.md` file in `content/guides/`.
- **FAQs:** add a `.json` file in `content/faq/`.

---

## Validation & testing

```bash
pnpm run lint          # ESLint
pnpm run typecheck     # TypeScript + vue-tsc
pnpm run test          # Vitest unit tests
pnpm run generate      # Static prerender to .output/public
pnpm run check:links   # Verify every internal link in .output/public
```

---

## GitLab Pages deployment

[`.gitlab-ci.yml`](.gitlab-ci.yml) runs `lint`, `typecheck`, and `test` on merge requests and the default branch, then generates and publishes `.output/public` via the `pages` job.

### Custom domain configuration (`snigdhaos.org`)

Domain and DNS records are **not** modified automatically. To attach `snigdhaos.org` in GitLab:

1. In GitLab project settings, open **Deploy → Pages → New Domain**.
2. Add `snigdhaos.org` (and optionally `www.snigdhaos.org`) and enable **Automatic certificate management (Let's Encrypt)**.
3. Configure the `A`/`ALIAS` and `_gitlab-pages-verification-code` `TXT` DNS records reported by GitLab.
4. Keep **Force HTTPS** enabled once TLS issuance completes.

---

## Authoritative sources used

All product, architecture, branding, and release information on this site was audited directly from public Snigdha OS GitLab repositories under `https://gitlab.com/SnigdhaOS` (group ID `146917592`), including:

- `SnigdhaOS/distributions/eclipse/iso`
- `SnigdhaOS/distributions/decentralize/iso`
- `SnigdhaOS/distributions/decentralize/web` (including official `snigdhaos.svg` brandmark)
- `SnigdhaOS/distributions/decentralize/docs`
- `SnigdhaOS/desktop/themes/plasma`
- `SnigdhaOS/packages/profiles`
- `SnigdhaOS/docs/developer/standards`
- `SnigdhaOS/apps/system-tools/*`
- `SnigdhaOS/tools/distrolab` (verified `v1.0.0` release via GitLab Releases API)
- `SnigdhaOS/libraries/librust`
- `SnigdhaOS/installer/crystal` and `SnigdhaOS/installer/calamares`
- Verified `1280×800` live-VM screenshots from `eclipse` `2026.12.31` (9 updated, 7 added) plus retained `2026.12.30` captures where newer equivalents are pending, stored as WebP in `public/screenshots/eclipse/`

No fictional release numbers, placeholder ISO downloads, checksums, chat servers, or unverified maintainer profiles are published.
