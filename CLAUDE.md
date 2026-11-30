# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev            # Start development server (localhost:5173)
npm run build          # TypeScript check + Vite build + dist/sitemap.xml
npm run lint           # Run ESLint
npm run lint:fix       # Auto-fix ESLint issues
npm run format         # Format with Prettier
npm run preview        # Serve the production build locally
npm run og-image       # Re-render og-image.png, favicon.ico, and app icons from the site logo
npm run index-content  # Index content into Meilisearch (optional)
```

Pre-commit hook runs `lint-staged` automatically (ESLint + Prettier on staged files).

### Deployment

The site deploys to Vercel at https://bettersantonino.org (`vercel.json`: SPA rewrite, cache and security headers). `site.websiteUrl` (`VITE_WEBSITE_URL`) feeds canonical URLs, link previews, and `scripts/generate-sitemap.mjs`. Static link-preview tags live in `index.html` because Facebook and Messenger don't run JavaScript; `src/components/SEO.tsx` sets the per-page ones.

## Architecture

This is a React 19 + TypeScript + Vite app: **BetterSantoNiño.org**, an independent community portal about the **Municipality of Santo Niño, Cagayan** (Region II). It is **not** the official LGU website: never describe it as official, use gov.ph-style headers or the municipal seal, or put words in officials' mouths. It started from the BetterGov LGU starter kit and uses React Router, Tailwind CSS v4, the `@bettergov/kapwa` design system, i18next, nuqs (URL state), and a YAML/Markdown content system. Much of the content is still placeholder: search for `TODO` and `[brackets]` to find values that need official data.

### Site configuration

`src/config/site.ts` holds the site name (`site.name`, "BetterSantoNiño.org"), the government it covers (`site.lguName`, `lguFullName`), the not-affiliated disclaimer, the organization's e-mail (`site.email`, default bettersantonino@gmail.com) and social links, and the Municipal Hall address, phone, e-mail (`lguEmail`), and office hours (phone and e-mail default to the official Contact Us details). Each value reads a `VITE_*` env var (see `env.example`) and falls back to a default, so the site works without an .env file. Use `site` from there instead of reading `import.meta.env` directly. Use `site.name` for the website and `site.lguName` only when referring to the municipal government.

### Routing (`src/App.tsx`)

- `/` — Home (hero with search card, services, government, hotlines)
- `/services`, `/services/:category`, `/services/:category/:documentSlug` — Services
- `/government`, `/government/:category`, `/government/:category/:documentSlug` — Government
- `/transparency`, `/transparency/:section` — Transparency hub (`full-disclosure`, `bids`, `ordinances`, `citizens-charter`)
- `/hotlines` — Emergency and office hotlines
- `/about` — About this website and about the municipality (`src/pages/About.tsx`)
- `/contribute` — "Help improve this site": ways for non-developers to help, as pre-filled e-mails to `site.email` (`src/pages/Contribute.tsx`). Content and transparency pages end with `src/components/ui/SuggestEdit.tsx`; build e-mail links with `contributeMailto()` from `src/config/site.ts`.
- `/search` — Meilisearch when `VITE_MEILISEARCH_HOST` is set, otherwise client-side search (`src/lib/localSearch.ts`)
- `*` — 404 (`src/pages/NotFound.tsx`); `Document` also renders it when a page is missing

Menus are built in `src/data/navigation.ts`, which also defines `transparencySections`. The navbar centers the `mainNavigation` dropdowns (Services, Government, Transparency) and puts About, Hotlines, Contribute, and a search icon (links to `/search`) on the right (`src/components/layout/Navbar.tsx`). The site does not publish news.

### Content System

#### Services (`content/services/`) and Government (`content/government/`)

1. **`src/data/services.yaml`** / **`src/data/government.yaml`** — Top-level categories (`category`, `slug`, `icon`, `description`). `icon` must be a Lucide icon name registered in `src/lib/icons.ts` (only those icons are bundled).
2. **`content/{services|government}/{category-slug}/index.yaml`** — Pages in the category (`pages:` with `name`, `slug`, `description`; optional `layout: grid|list`, `title`, `description`, and `searchable: true` to show a filter box above the cards). Each `name` must match the page's `# Title`. Service categories can also have `office` (`name`, `head`, `headTitle`, `phone`, `facebook`, `charter` PDF link) and `forms` (`name`, `url`), shown in the "Office in charge" panel (`src/components/services/OfficePanel.tsx`).
3. **`content/{services|government}/{category-slug}/{page-slug}.md`** — Page content.

When adding a category (services or government):

- Add an entry to the matching YAML file in `src/data/`
- Create `content/{services|government}/{slug}/index.yaml`
- Add the static import and mapping entry to `categoryIndexMap` in `src/data/yamlLoader.ts` (one map serves both trees).

URLs have two levels below the section (`/government/:category/:page`), so anything that needs its own list of pages becomes a category. For example, each of the 31 barangays is a page under the `barangays` category (`content/government/barangays/`, generated from `docs/official-site/government/barangay-directory.md`).

Both `/services/:category` and `/government/:category` render through `src/components/category/CategoryPage.tsx`.

#### Officials

Elected officials and department heads live in `src/data/officials.yaml` (groups such as `mayor`, `vice-mayor`, `sangguniang-bayan`, `department-heads`), with photos in `public/images/officials/` (downloaded from santonino.gov.ph). A Markdown page shows a group as photo cards with a fenced block:

````md
```officials
sangguniang-bayan
```
````

The block is rendered by `src/components/government/OfficialsGrid.tsx` (hooked into the `pre` renderer in `src/lib/markdownComponents.tsx`). Update names in the YAML, not in the pages.

Markdown files are loaded dynamically via `import()` in `src/lib/markdownLoader.ts`. The title is the first `# Heading` and the description is the first paragraph. Service pages share one structure: a summary table (office, fee, processing time), then who can apply, requirements, how to apply, and where to get help, ending with a "Source:" line linking the Citizen's Charter PDF it came from.

Service content comes from the official site's Citizen's Charter; the extracts are in `docs/official-site/citizens-charter/` (the full site copy is in `docs/official-site/`). Where something is unconfirmed, show readers a `> **Before you go:** …` note and keep the internal detail in a `<!-- TODO: … -->` comment (raw HTML is skipped when rendering, so comments never show). Never leave a visible "TODO" on a page.

#### Companion JSON files

A markdown page can have a companion JSON file with the same slug (e.g. `executive.md` + `executive.json`). `interpolate()` replaces `{PLACEHOLDER}` tokens: JSON value → `VITE_<KEY>` env var → unchanged token.

#### Transparency (`content/transparency/`)

`full-disclosure.yaml`, `bids.yaml`, `ordinances.yaml`, and `citizens-charter.yaml` are loaded by `src/lib/transparencyLoader.ts`. The records come from the official site, and each record's `file` is a full URL to the file on `https://santonino.gov.ph/wp-content/uploads/…`. Files are linked, not stored in the repo. Many official links still use the dead old domain `santonino.sitesphil.net`; the same path works on `santonino.gov.ph`. `ordinances.yaml` holds ordinances and executive orders (`type: Ordinance | Resolution | Executive Order`). Each office in `citizens-charter.yaml` has its Charter PDF (`file`) and a `link` to the matching Services page. Lists render through `src/components/transparency/RecordTable.tsx` (search and URL-backed filters; a table on desktop, cards on mobile); download buttons show the file type from the URL.

#### Hotlines

`src/data/hotlines.yaml`, parsed in `src/data/hotlines.ts`, rendered by `src/components/hotlines/HotlineCard.tsx` on `/hotlines`. Numbers, Facebook pages, and e-mails come from the Hotlines and Contact Us pages of santonino.gov.ph. Each entry can have `numbers` (tap-to-call; numbers in `[brackets]` are placeholders and are hidden), `facebook`, and `email`, so offices without a published number still show a way to reach them. Entries with `emergency: true` get the red emergency styling.

### Search

`scripts/index-content.mjs` indexes services and government pages into Meilisearch. Without Meilisearch, `/search` and the hero suggestions use `src/lib/localSearch.ts`, which indexes pages, transparency records, hotlines, and the About page in the browser (accent-insensitive, so "nino" matches "Niño").

### Internationalization

- i18next with `HttpBackend` (`src/i18n.ts`) loads `public/locales/{lang}/common.json`
- Only `en` exists. `AVAILABLE_LANGUAGES` in `src/i18n/languages.ts` controls the language picker, which stays hidden while it has one entry. Add a code there after creating its `common.json`.

### UI Components

Reusable primitives live in `src/components/ui/`: `Section`, `Heading`, `Text`, `Breadcrumbs`, `ScrollToTop`, and `PageCardList` (the page cards on a category listing). `src/components/home/CategoryGrid.tsx` renders the category cards on Home, `/services`, and `/government`; `src/components/category/CategoryPage.tsx` renders a category's page list with the office panel. Cards share one style: Kapwa `Card hoverable` with `border-t-4 border-primary-500`, the whole card is one link, and icons sit in a `bg-primary-100 text-primary-600 rounded-md p-3` tile. Cards and banners come from `@bettergov/kapwa` (`@bettergov/kapwa/card`, `@bettergov/kapwa/banner`). Theme colors (`primary`, `secondary`, `accent`, `success`, `warning`, `error`, `gray`) are defined in `src/index.css`.

### Code Style

- Single quotes, 2-space indentation, trailing commas (ES5), semicolons, 80-char line width (enforced by Prettier)
- Arrow functions omit parens for single arguments
- A file that exports React components should not also export constants (react-refresh lint rule)
