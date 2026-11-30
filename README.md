# BetterSantoNiño.org

An independent, community-run guide to the services, offices, and public
records of the **Municipality of Santo Niño, Cagayan** (Region II), written in
plain language and built to work well on a phone.

> **Not an official website.** BetterSantoNiño.org is not affiliated with the
> municipal government. For official transactions, visit or call the Municipal
> Hall, or go to the official website at
> [santonino.gov.ph](https://santonino.gov.ph).

Live site: <https://bettersantonino.org>

## What's on the site

- **Services:** requirements, fees, processing times, and steps, taken from the
  municipality's Citizen's Charter
- **Government:** officials, municipal offices, the 31 barangays, plans and
  programs
- **Transparency:** Full Disclosure Policy reports, bids, ordinances and
  executive orders, and Citizen's Charter files, linked to the originals on
  santonino.gov.ph
- **Hotlines:** emergency and office numbers you can tap to call
- **Search** across all of the above

Every page ends with a **Source:** line that says where its information came
from. A copy of the official site that the content was checked against is in
[`docs/official-site/`](docs/official-site/).

## Run it locally

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command                 | What it does                                               |
| ----------------------- | ---------------------------------------------------------- |
| `npm run dev`           | Start the development server                               |
| `npm run build`         | Type-check, build to `dist/`, and write `dist/sitemap.xml` |
| `npm run preview`       | Serve the production build locally                         |
| `npm run lint`          | Run ESLint                                                 |
| `npm run format`        | Format with Prettier                                       |
| `npm run og-image`      | Re-render the link preview image, favicon, and app icons   |
| `npm run index-content` | Index pages into Meilisearch (optional)                    |

No `.env` file is needed: every setting has a default in
[`src/config/site.ts`](src/config/site.ts). See [`env.example`](env.example) for
what can be overridden.

## Editing content

| What                               | Where                                                    |
| ---------------------------------- | -------------------------------------------------------- |
| Service and government pages       | `content/services/…/*.md`, `content/government/…/*.md`   |
| Pages in a category                | `content/{services,government}/<category>/index.yaml`    |
| Categories                         | `src/data/services.yaml`, `src/data/government.yaml`     |
| Officials and photos               | `src/data/officials.yaml`, `public/images/officials/`    |
| Hotlines                           | `src/data/hotlines.yaml`                                 |
| Transparency records               | `content/transparency/*.yaml`                            |
| Site name, address, contact e-mail | `src/config/site.ts` (or `VITE_*` environment variables) |

See [CONTENT-GUIDE.md](CONTENT-GUIDE.md) for writing rules and
[CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md) for editing on GitHub without
installing anything.

Ground rules:

- Only publish what an official source says, and end each page with a
  `Source:` line that links to it.
- If something is unconfirmed, show readers a `> **Before you go:** …` note
  and keep the detail in a hidden `<!-- TODO: … -->` comment.
- Never describe the site as official or use the municipal seal.

## Contributing

You don't need to be a developer to help.

- **Everyone:** e-mail corrections, missing information, photos, or offers to
  translate to bettersantonino@gmail.com. The site's
  [Help improve this site](https://bettersantonino.org/contribute) page has
  pre-filled e-mails for each, and every service, government, and
  transparency page has a "Suggest an edit" link.
- **Comfortable with GitHub:** edit pages in the browser by following
  [CONTENT-MANAGEMENT.md](CONTENT-MANAGEMENT.md), or open an issue.
- **Developers:** fork the repository, make your change on a branch, run
  `npm run lint` and `npm run build`, and open a pull request.

## Deploy to Vercel

The repository is ready for Vercel: [`vercel.json`](vercel.json) sets the
build, sends every route to the single-page app, and adds caching and security
headers.

1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub
   repository. Vercel detects **Vite**; keep the defaults (build
   `npm run build`, output `dist`).
2. Under **Environment Variables**, add
   `VITE_WEBSITE_URL` = `https://bettersantonino.org`. It's also the default,
   so this only matters if the address changes.
3. Click **Deploy**.
4. In the project, open **Settings → Domains**, add `bettersantonino.org` and
   `www.bettersantonino.org`, and add the DNS records Vercel shows at your
   domain registrar.

After that, every push to `main` deploys to production, and every pull
request gets its own preview URL.

To check link previews after a deploy, paste a page URL into Facebook's
[Sharing Debugger](https://developers.facebook.com/tools/debug/).

## Tech

React 19, TypeScript, Vite, Tailwind CSS v4, the
[`@bettergov/kapwa`](https://www.npmjs.com/package/@bettergov/kapwa) design
system, React Router, and i18next. The project started from the BetterGov LGU
starter kit.

## License

See [LICENSE](LICENSE).
