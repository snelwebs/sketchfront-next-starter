# SaaS 1.1.0

Select `./templates/saas` in the starter's `sketchfront.template.json` and run `npm run dev` to see your exported site at [localhost:3000](http://localhost:3000/). Use `SKETCHFRONT_TEMPLATE=./templates/saas npm run build` for a single build.

The header uses the site's optional `headerButton`. The header and footer use `siteLogoDark` when available. The hero displays the supplied image or a built-in illustration of a website editor. Feature grids, numbered steps, highlights and calls to action use the site's palette. A `featuresStyle44` section with matching fact labels displays a plan comparison. Plans with different fields keep their own cards.

On contact pages, `FormStyle5` places the introduction beside the published CMS form on wide screens. It uses the supplied photo or a built-in envelope illustration. On phones the fields follow the introduction in one column and the decorative illustration is omitted.

## Mega menu

The menu follows the visible CMS navigation in order. Each group links to its landing page through the illustrated panel. Subpages and categories show their CMS descriptions or a preview of the first two article titles. Documentation, tutorial and directory collections without visible menu children preview up to six published entries, one per topic. Other pages and inline collections keep direct links.

Open a group by hovering, tapping or pressing Enter. Tab moves through its links and Escape returns focus to the trigger. When the header needs more room, the same links expand inside the mobile menu.

## Breadcrumbs and directories

Every page below the homepage shows a breadcrumb trail. Parent links follow the CMS hierarchy, including nested categories when an entry has a short URL. Category navigation expands the current branch.

Use `directoryStyle1` for integrations, partners or other directories. Each card links to its entry and displays its image or initials. Custom fields with the `url` role and `card` visibility provide direct links using the CMS field labels. Visitors can browse categories or search lists of five or more entries. The collection's formatted text follows the cards.

## Documentation and tutorials

| CMS collection layout | Presentation |
| --- | --- |
| docsStyle1 | Documentation with topic navigation beside the article list on wide screens |
| docsStyle2 | Tutorial grid with category navigation and supplied thumbnails. Up to six entries use illustrations for missing images. Larger grids use compact cards. |
| docsStyle3 | Reference index with a horizontal topic bar |

Create separate collections in the CMS to use the layouts together. Exports with a `tutorial` or `tutorials` family also use the grid. Category pages inherit the parent design and use ordinary links. On smaller screens the Categories button expands lists of five or more topics. Lists of five or more entries include local search across titles, topics, subtitles and displayed summaries. The links remain visible with JavaScript disabled.

Entries open in a single column with breadcrumbs and horizontally scrollable code blocks. The template preserves escaped angle brackets in code examples. Article images with root-relative `/docs-media/` paths load over HTTPS from the website host in the snapshot manifest. Those screenshots need the original host to remain available.

## Sample preview

Run `npm run template:preview -- saas` from the starter directory for the fictional [Relaykit developer hub](http://127.0.0.1:3107/). Set `SKETCHFRONT_SNAPSHOT=snapshot` to use your own exported site on the preview port.

The preview content lives in `scripts/saas-preview.mjs`. Build it with `npm run template:preview -- saas --build`. The output is in `.template-previews/preview-saas`.
