# Template packages for the Sketchfront Next.js starter

The static starter owns snapshot loading, CMS routes, locale links, metadata, forms and default renderers.
A template package adds styles and can supply section, banner and collection components.

| Design | Layout |
| --- | --- |
| Default | The starter's original renderers |
| Accounting | Split hero with ledger-inspired artwork, a service introduction beside cards, and compact collection rows |
| Consulting | Split hero with a left-hand arched media frame, full-width service cards, and a two-column collection index |
| Financial Advisory | Centered hero with panoramic artwork, stacked service rows, and tinted collection links |
| Yoga Studio | Arched-photo hero, alternating service rows, ruled practice steps, a featured quote, figures, portrait cards and an editorial collection index; the same design as the other starters' Yoga Studio ([its README](../templates/yoga-studio/README.md)) |
| [SaaS](../templates/saas/README.md) | Illustrated product hero, feature grid, plan comparison, searchable documentation and tutorial collections |
| Training and Education | Split introduction, training highlights, feature grid and course cards |

Training and Education is at 1.2.0 ([layout gallery](../templates/training-education/README.md#layout-gallery)) and SaaS is at 1.1.0. The other four packages are at 1.0.0. All retain the page contract's section navigation,
page entries and child pages. Collection categories and inline families keep their existing behavior.
Separately routed details use a single full-width content column and retain the category or collection back link.

## Compare the previews

Run these commands in separate terminals at the starter root. SaaS uses a fictional Relaykit developer hub. The other previews use the same fictional
Alder & Field content. The preview has no CMS dependencies and is configured to stay out of search indexes.

| Command | Preview |
| --- | --- |
| `npm run template:preview -- default` | [Default](http://127.0.0.1:3100/) |
| `npm run template:preview -- accounting` | [Accounting](http://127.0.0.1:3101/) |
| `npm run template:preview -- consulting` | [Consulting](http://127.0.0.1:3102/) |
| `npm run template:preview -- financial-advisory` | [Financial Advisory](http://127.0.0.1:3103/) |
| `npm run template:preview -- yoga-studio` | [Yoga Studio](http://127.0.0.1:3104/) |
| `npm run template:preview -- saas` | [SaaS](http://127.0.0.1:3107/) |
| `npm run template:preview -- training-education` | [Training and Education](http://127.0.0.1:3105/) |

If a port is already in use, pass `--port 3311` (or any free local port) after the template name.

Compare `/`, `/about/`, `/services/`, `/services/accounting/`, `/insights/practice-notes/`,
and the empty `/insights/guides/` category. Use the header's Appearance selector to check Light,
Dark, and Site default. The visitor's browser remembers the choice per preview origin.

To preview an existing site, set `SKETCHFRONT_SNAPSHOT` to an exported snapshot directory.
Package components and styles update while the dev preview is running. Saving the palette in
`sketchfront.template.json` reloads the preview. The template name in the preview command fixes
its design. Run `npm run dev` to switch designs by editing the file. Restart the preview to
change its snapshot.

## Build a static preview

Append `--build` to the preview command. Each template writes to its own directory, so an ordinary
production build can still use `out/`. Run static builds one at a time in each checkout.

```sh
npm run template:preview -- accounting --build
python3 -m http.server 3201 --bind 127.0.0.1 --directory .template-previews/preview-accounting
npm run check -- --snapshot .template-previews/sample --out .template-previews/preview-accounting
npm run check:content -- --snapshot .template-previews/sample --out .template-previews/preview-accounting
```

Open [the static export](http://127.0.0.1:3201/). Stop a template's dev process before building its
static preview. Use the same snapshot for the build and both checks. Rebuild to refresh a static preview.

## Select a template for a site

Add `sketchfront.template.json` in the starter root for normal `npm run dev` and `npm run build`.
To use the CMS palette as saved in the snapshot, set only the template:

```json
{
  "template": "./templates/accounting"
}
```

Add an optional `theme` object to override individual values, just as in the Astro starter. For
example, this changes the primary color and the site's default mode. The rest of the palette
still comes from the same CMS settings.

```json
{
  "template": "./templates/accounting",
  "theme": {
    "primary": "#17534A",
    "baseBackground": "dark"
  }
}
```

| Setting | Source order |
| --- | --- |
| Template | `SKETCHFRONT_TEMPLATE`, then `template` in the file, then `default` |
| Each palette color | Matching `theme` key, then the snapshot's `settings.colorScheme`, then the starter fallback |
| Appearance | Visitor's Light or Dark choice, then `theme.baseBackground`, then the CMS default, then Light |

Use a project-relative directory or an installed npm package name. Omit `template` or set it to
`"default"` to use the starter's renderers. Palette overrides work with the default renderer too.

The optional `theme` object accepts `primary`, `secondary`, `accent`, `neutralGray`, `success`,
`warning` and `error` as three- or six-digit hex values and `baseBackground` as `light` or `dark`.
CMS fields such as `industryType` and `industryTypeKey` describe the site. They do not select a
template or set a CSS color. The professional packages use the primary for main actions, the secondary for the hero media
edge, and the accent for the active navigation marker. Large surfaces blend the primary and secondary
into the page background, and neutral text stays legible in both modes. Status colors are reserved
for feedback such as form success and errors. In packages with the appearance selector, choose **Site default** to clear a stored visitor
preference. The Next.js root uses the default-language snapshot settings for the site-wide palette.

Run `npm run fetch` to pull changes from the Settings API, then refresh the dev page or rebuild
the static site. The preview commands use the fictional snapshot unless you set `SKETCHFRONT_SNAPSHOT`.
While `npm run dev` is running, creating, editing or deleting the selection file restarts Next.js
on the same port. Reload the page if your browser still shows the previous design.

## Pack, install or copy

Use the package name in the selection file after installing a version. Run the install command
from the target starter, with the tarball available there.

```sh
npm pack ./templates/accounting
npm install --save-exact ./sketchfront-next-accounting-1.0.0.tgz
npm run template:copy -- @sketchfront/next-accounting ./templates/my-accounting
```

You can also copy directly from `./templates/accounting`. The copy command requires a new
destination. Select the copied directory to edit its package source. These packages require
a compatible Sketchfront Next.js starter, which provides content types and reusable components.

## Package interface

- In `package.json`, declare `sketchfront.framework` as `nextjs` and `sketchfront.templateApi` as
  `1`. Include the entry point, stylesheet and any imported source in npm's `files` list.
- Export a default object from `template.tsx` that satisfies `lib/templates/types.ts`. Put stylesheet
  rules in `styles.css`, scoped to the package's root `data-template` value.
- Set `adaptiveNav: true` to show the menu as one row only when it fits beside the brand, else the menu button:
  `components/AdaptiveHeader.tsx` measures it and sets `<header data-nav-layout="wide" | "compact">`, without the
  professional styles. Style both layouts in `styles.css` (see Yoga Studio's).
- Supply a section contract for every section override in `section-contracts.json`. Use
  `npm run contract -- --type features_or_services` with the package selected to inspect its contract. The project’s exact layout wins first.
  The package can then match an exact layout, a mapped variant, or a section type. Unmatched
  sections go through the starter's variant, type and generic fallbacks.
- A `collections` override renders the entry list. A `collectionLayouts` override renders the whole
  collection body, including category navigation and formatted text. Both keep the CMS order and
  localized detail links. The starter handles inline families and the existing route contracts.
- An optional `Breadcrumbs` component receives the current route, site and address on every non-home
  route. Include the parent link in the trail because it replaces the separate back link on entries.
- Follow the [template guide](TEMPLATE_GUIDE.md) and run the checks with the default and selected
  renderer using the same snapshot.
