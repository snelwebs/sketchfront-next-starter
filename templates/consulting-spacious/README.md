# Consulting Spacious

A consulting template for the [Sketchfront Next.js starter](../../README.md): wide margins, a measured editorial
column, square rules instead of cards, and almost no decoration. It is a second design beside the existing
**Consulting** package, so both can be compared on the same website.

| | |
| --- | --- |
| Package | `@sketchfront/next-consulting-spacious` |
| Version | 1.0.0 |
| Business type | consulting |
| Template API | `1` (Next.js) |
| Preview | `npm run template:preview -- consulting-spacious` → <http://127.0.0.1:3106/> |

## The design

- **Space.** Every section owns a large top and bottom padding (`--space`); the hero, section introductions, service
  rows and collection index are separated by hairline rules rather than boxes or shadows.
- **Typography.** Headings use the website's heading font at a tight, productive tracking with a clear size step. Body
  text stays near a 62-character measure. The eyebrow line is small, uppercase and spaced.
- **Restraint.** One rule colour (`--cs-rule`) and one accent ink (`--cs-accent`) derived from the CMS palette. Photos
  are square-cornered and never used as backgrounds; the only decorative marks are a rule, an index number and an
  arrow, all hidden from assistive technology.
- **Palette.** The package derives its page background, surface and text from the website's `--primary` plus a warm
  paper tone, and uses the CMS `--primary`, `--secondary` and `--accent` for actions, marks and the active menu. A
  `theme` object in `sketchfront.template.json` changes only the values it names; the rest still comes from the CMS.
  Light and dark are both defined.
- **Motion.** Transitions are limited to hover colour changes and are disabled by `prefers-reduced-motion`.

## Sections

Every component shows only content from the CMS, in the CMS order, and leaves empty fields out. The contract of each
one is in [`section-contracts.json`](section-contracts.json); anything a component does not show is rendered below it
by the starter's `Extras`.

| Type | Design |
| --- | --- |
| `headers` | Ruled heading, lead, buttons and facts beside a tall portrait; facts in a ruled row below |
| `features_or_services` | Introduction, wide section photograph, then one ruled row per service with an index number |
| `cta` | Ruled statement with its buttons opposite and an optional wide photograph |
| `about_or_contacts` | Story and formatted text beside facts and buttons; the cards as ruled rows |
| `how_does_works` | Introduction, then the numbered steps as ruled rows |
| `testimonials_or_reviews` | The first quote wide, the other quotes in ruled columns |
| `logo_clouds_stats` | Figures from facts and titled items, logos from photo-only items, in a ruled stat row |
| `teams` | A ruled portrait grid with role, biography, facts and buttons |
| `faq` | Introduction beside native `<details>` disclosures; works without JavaScript |
| `content` | The heading and formatted text beside the items, each with its own text |
| `portfolio_or_projects` | One project per ruled row, photograph beside the text |

The package does not override `tabs` or `form`; those fall back to the starter renderers and receive the package styles.

## Collections and routes

- `blog`, `services` and the default family use a **numbered collection index**: every entry in the CMS order, with
  its category, subtitle, title and one line, linking to its own page. No cards, no shadows.
- Page, collection and category banners use a ruled title block and an optional photograph below the title.
- Entry pages keep the starter's single full-width content column and the category or collection back link.
- The page and collection contracts are the starter's (`components/routes/contracts.json`), so page entries, sub-pages,
  section navigation, categories and inline FAQ/testimonial families keep their existing behavior.
- The header uses the starter's adaptive layout (`professionalStyles`): one row when the menu fits, the menu button
  otherwise. The appearance control offers **Site default**, **Light** and **Dark**, remembered by the browser.

## Use it

```sh
# Preview with the shared fictional Alder & Field sample content
npm run template:preview -- consulting-spacious

# Static preview and the starter checks
npm run template:preview -- consulting-spacious --build
npm run check -- --snapshot .template-previews/sample --out .template-previews/preview-consulting-spacious
npm run check:content -- --snapshot .template-previews/sample --out .template-previews/preview-consulting-spacious
```

Select it for a website by writing `sketchfront.template.json` in the starter root:

```json
{
  "template": "./templates/consulting-spacious"
}
```

```json
{
  "template": "./templates/consulting-spacious",
  "theme": {
    "primary": "#203A34",
    "baseBackground": "dark"
  }
}
```

Omit `theme` to use the palette saved in the CMS. Install the package (`npm pack ./templates/consulting-spacious`) or
copy it (`npm run template:copy -- @sketchfront/next-consulting-spacious ./templates/my-consulting`).

## Checks

Run from the starter root; both websites use the same commands.

```sh
npm run typecheck
npm run build
npm run check
npm run check:content
```

The package follows the starter's [template guide](../../docs/TEMPLATE_GUIDE.md) and
[package guide](../../docs/TEMPLATE_PACKAGES.md). [Screenshots](../../docs/screenshots/consulting-spacious/README.md)
show the sample site at 1440 px and 360 px in light and dark.
