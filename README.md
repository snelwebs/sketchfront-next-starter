# Sketchfront Next.js starter

Build a Sketchfront website with Next.js, using Sketchfront as a **headless CMS**: the owner edits the content in
Sketchfront, and you own the code, the design and the hosting. Every page, collection and entry of the website, in
every language, with its sections, menu, footer, colours, fonts and forms. The output (`out/`) is a static site for
any web host.

Every text on the site comes from the website's content. The starter adds only the frame: the layout, the styles,
and a few interface words (the 404 page, "Skip to content", form fallbacks).

## How it works

```
npm run fetch   →  snapshot/   the website's published content as JSON (the Websites API's answers)
npm run build   →  out/        a static site: one HTML page per web address
```

- **`npm run fetch`** reads the website's public content API and writes `snapshot/`, in the same format as the `api/`
  folder of the website download (Admin panel → Profile → Download your websites). Either works as `snapshot/`.
- **`npm run build`** is `next build` with `output: 'export'`: every address in `snapshot/routes.json` becomes a page
  at the website's own address (`/about/`, `/blog/my-post/`, `/nl/over-ons/`). Nothing runs on a server.
- **New content** needs a new build. With **automatic builds**, Sketchfront starts one on your host whenever the
  owner saves (or publishes), at most once a minute (see Publishing).

## Quick start

```bash
npm install
cp .env.example .env.local      # then set SKETCHFRONT_SITE (and the key, if needed)
npm run fetch                   # → snapshot/
npm run dev                     # http://localhost:3000
npm run build                   # → out/
npm run check                   # every address built, no broken links, no keys or secrets in out/
npm run check:content           # nothing the owner wrote is missing from the built pages
```

Requirements: Node.js 20.9 or later.

## Settings (environment variables)

| Variable | | Used by |
|---|---|---|
| `SKETCHFRONT_SITE` | The website's Sketchfront address or custom domain, e.g. `mysite.sketchfront.website` | `npm run fetch`, the forms |
| `SKETCHFRONT_CONTENT_KEY` | A content key, only if the website requires one (below) | `npm run fetch` only |
| `SITE_URL` | Where the site will be published, e.g. `https://www.example.com` (canonical links, `sitemap.xml`). Optional on Vercel and Netlify: without it the build uses the project's production address (`VERCEL_PROJECT_PRODUCTION_URL`, Netlify's `URL`) | the build |
| `SKETCHFRONT_API` | The Websites API (default `https://websites.sketchfront.io/api/websites/v1`) | `npm run fetch`, the forms |
| `SKETCHFRONT_SNAPSHOT` | The snapshot folder (default `snapshot`) | `npm run fetch`, the build |

Locally, put them in `.env.local` (not committed). On a host, set them as environment variables.

### Content key

The owner can require a key for the website's content API (Sketchfront admin panel → **Developer Access** →
"Require a key to read the content API"). Then ask the owner for a **content key** (made under Developer Access →
Content keys; one per developer or host, read-only, revocable) and set it as `SKETCHFRONT_CONTENT_KEY`.

- Only `npm run fetch` reads it. It is sent as the `X-Content-Key` header and never written to `snapshot/` or `out/`.
- Never commit it, and never prefix it with `NEXT_PUBLIC_`: that would put it in the browser.
- `npm run check` fails if anything that looks like a key is in `out/`.

## What is (and is not) in this starter

It uses only what any developer may use: the website's **public** content API (with a content key when the owner
requires one) and the public form endpoint. It has nothing of the Sketchfront-hosted website's own frontend: no
draft previews, no admin sign-in, no cache-refresh endpoint, no shared secrets. Drafts stay in Sketchfront: the
snapshot holds published content only, as visitors see it.

## Project layout

```
app/
  layout.tsx              the page frame: language, the website's colours and fonts (components/Theme.tsx)
  [[...slug]]/page.tsx    every address of snapshot/routes.json, in every language
  not-found.tsx           404
  sitemap.ts, robots.ts   from SITE_URL and the website's "Allow search engines" setting
  globals.css             all styles (plain CSS, the website's colours and fonts as CSS variables)
components/
  Nav.tsx, Footer.tsx     menu (with the language links) and footer, from settings and navigation
  routes/                 PageRoute, CollectionRoute (collections and categories), EntryRoute
  sections/               one component per section type, and the registry (index.tsx)
  collections/            the collection designs by family, and the registry (index.tsx)
  parts.tsx               Heading, Rich (formatted text), Buttons, Facts, Photo, Card, Banner
  CmsForm.tsx, Tabs.tsx   the only components that run in the browser
lib/
  snapshot.ts             reads snapshot/ (build time only): getSite(lang), readData(file), routes
  content.ts              texts (sample content left out), photos, links per language, safe HTML
  forms.ts, metadata.ts
scripts/
  fetch-snapshot.mjs, check-site.mjs
```

## Customising

**Sections.** Each section has a type (`subsectionType`) and, on the Sketchfront website, a design name
(`layoutName`, e.g. `FeaturesStyle20`). `components/sections/index.tsx` picks the component:

```tsx
// components/sections/index.tsx
import MyFeatures from './MyFeatures';

export const BY_LAYOUT = { FeaturesStyle20: MyFeatures };   // one design of the website
// or change BY_TYPE.features_or_services to restyle every features section
```

Every type but tabs has **design variants** (call to action: card, split; about: story; team: cards; steps: timeline,
split; features: rows, icons; testimonials: featured, list; header: split, centred, cards; FAQ: columns, split; logos &
stats: band; projects: rows; content: aside, note; form: centred, photo) in `components/sections/variants/`, three footer designs
(centred, bar, contact) in `components/footers/`, and all 156 of Sketchfront's designs are mapped to their closest variant in `components/sections/variants.json` (`BY_VARIANT`; the
same map as the Hugo starter). A component in `BY_LAYOUT` wins over the map.

…and its contract in `components/sections/contracts.json` (what it shows; the build stops without one):

```json
"FeaturesStyle20": { "section": ["title", "subtitle", "description", "items"], "items": ["title", "description", "image"], "requiresAny": ["items"] }
```

A section component receives `{ section, site }`: the section as the API gives it (`title`, `subTitle`, `shortDesc`,
`fullDesc`, `subMenu` items, `linkGroups` buttons, `textGroups` facts, `featureImage`…) and the website in that language.
Every section is wrapped in `<section class="section section-<type> layout-<LayoutName>">`, for CSS only.

| Type | Component |
|---|---|
| `headers` | Hero: photo behind, main heading, buttons, facts |
| `about_or_contacts` | Text and photo side by side, contact details, items as cards |
| `cta` | A coloured band with heading and buttons |
| `content` | The full text; items each with their own text, side by side |
| `faq` | Questions that open to their answer |
| `features_or_services` | A grid of cards |
| `how_does_works` | Numbered steps |
| `logo_clouds_stats` | Logos (photo only) or figures (title and label) |
| `portfolio_or_projects` | Photo grid with captions |
| `tabs` | Tabs (panels one below the other without JavaScript) |
| `teams` | People: portrait, name, role |
| `testimonials_or_reviews` | Quotes |
| `form` | Text, contact details and the website's form |
| anything else | `Generic`: heading, text, photo, items as cards, buttons |

**Collections** by design family (`templateLayoutName` without `StyleN`: `productsStyle2` → `products`): the family's
contract in `components/routes/contracts.json` names its list design (`BY_TEMPLATE` in `components/collections/index.tsx`):
`Cards` for blog, services, products and the default; `List` for events, jobs, locations, docs; `Gallery`, `Faq`,
`People`, `Testimonials`. A design of your own for a family: `BY_FAMILY`.

**Page layouts** have contracts too (`components/routes/contracts.json` `pages`): how a page's own entries are shown
(cards or a list) and whether its sub-pages are. `npm run contract -- <LayoutName>` shows Sketchfront's own design of a
section or collection before you design yours.

**Styles:** `app/globals.css`. The website's colours and fonts arrive as `--primary`, `--secondary`, `--accent`,
`--neutral`, `--font-body`, `--font-heading`; a colour scheme with a dark background sets `data-background="dark"`.
Use Tailwind or anything else if you prefer.

**Data in your own components** (server components, build time):

```tsx
import { getSite, readData } from '@/lib/snapshot';

const site = getSite('en');                       // settings, navigation, routes, byId['page-12'] → address
const page = readData(site.routes['/about']?.file, {});
```

## Templates: contracts and checks

Every section component has a **contract** (`components/sections/contracts.json`, same key as in the registry): the
fields it shows. What a component does not show is rendered below it (`components/sections/Extras.tsx`), so nothing the
owner wrote goes missing; a list section without items (testimonials, FAQ, team…) is left out. `npm run check:content`
compares every built page with the snapshot and fails when content is missing. Design rules, the contract format, page
and collection layouts and a checklist: **[docs/TEMPLATE_GUIDE.md](docs/TEMPLATE_GUIDE.md)**. Instructions for AI
agents: [AGENTS.md](AGENTS.md).

## Static export, or a server

The starter is a static export: no server, nothing secret at runtime, any host. That is a choice you can change: a
server-rendered version (remove `output: 'export'`, read the API at request time with revalidation) needs a Node.js
host and keeps the content key on that server (still never `NEXT_PUBLIC_`). The content format and the components stay
the same.

## Publishing

Any host that runs `npm run fetch && npm run build` and serves `out/`:

| Host | Set up |
|---|---|
| **Vercel** | Import the repository (framework Next.js). Build command `npm run fetch && npm run build`. Environment variables `SKETCHFRONT_SITE`, `SITE_URL` (and `SKETCHFRONT_CONTENT_KEY`, if needed). Build hook: Settings → Git → Deploy Hooks |
| **Netlify** | Import the repository; `netlify.toml` sets the build. Environment variables as above. Build hook: Site configuration → Build & deploy → Build hooks |
| **Cloudflare Pages** | Workers & Pages → Create → **Continue to Pages** → connect the repository, framework preset None. Build command `npm run fetch && npm run build`, output `out`, environment `NODE_VERSION=22` and the variables above. Build hook: Settings → Builds → Deploy hooks |
| **statichost.eu** (EU) | Connect the repository; `statichost.yml` sets the build (`node:22`, `npm ci && npm run fetch && npm run build`, `out`). In the dashboard choose Docker, not a preset. Variables as above. Build hook: `https://builder.statichost.eu/<site name>` |
| **Any host** | Build locally or in CI, then upload `out/` |

**Automatic builds:** in the Sketchfront admin panel, **Developer Access → Automatic builds → + Add build hook**, paste
the host's build hook URL, **Save and build**. A website can have up to 10 build hooks (this starter and others, on
several hosts); every one is built after each change. On statichost.eu with "Enforce authentication", add its API token
in the same form.

## Where it runs

Tested end to end with automatic builds: statichost.eu, Vercel, Netlify and Cloudflare Pages (create it with "Continue
to Pages", framework preset None, and set `SITE_URL` there).

## Limits

- A few designs per section type (24 variants, footers included, every Sketchfront design mapped to one) and one per collection family;
  the Sketchfront-hosted website has 156.
- Icons named in the content (e.g. `calendar-check`) are not drawn.
- Photos stay at their addresses (the website's CDN, Pexels, Unsplash): `images.unoptimized` is on.
- Google Fonts load from Google: self-host them if your privacy policy requires it.
- Forms post to the Sketchfront website: messages arrive in its admin panel.
- The site is as fresh as its last build.

## Template packages

Preview Accounting, Consulting, Financial Advisory and Yoga Studio on shared sample content, or select a package for an existing website. See [the package guide](docs/TEMPLATE_PACKAGES.md) for preview URLs, selection, palette overrides and installation.

## AI skills

The starter includes skills for AI coding assistants in `.agents/skills/`: `sketchfront-design`, `design-section`,
`create-template-package` and `review-template`. Codex, Mistral Vibe and Cursor read that folder; Claude Code reads the
links in `.claude/skills/`. Mistral Vibe loads them once you trust the project folder. Ask for what you need ("design a
new testimonials section"), or name a skill. With another assistant, ask it to read `AGENTS.md` first.

On Windows, turn on Developer Mode and run `git config --global core.symlinks true` before you clone, or copy
`.agents/skills` to `.claude/skills`. `sketchfront-design` is adapted from other authors' work; its `NOTICE.md` has the
sources and licences.

## Licence

MIT: you may use, change and share your copy, also for client websites. See [LICENSE](LICENSE).
