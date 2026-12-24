# Training and Education

Version 1.2.0 uses the site's palette and typography. The introduction pairs a photograph with course links and places highlights underneath. Without a photograph the introduction is centered. Features, page entries and collections use responsive grids. Individual entries retain the starter's single column.

Run from the starter directory to preview the current snapshot at http://127.0.0.1:3105/.

```sh
SKETCHFRONT_SNAPSHOT=snapshot npm run template:preview -- training-education
```

For a production build without changing the saved selection, run
`SKETCHFRONT_TEMPLATE=./templates/training-education npm run build`.

## Layout gallery

```sh
npm run template:preview -- training-education --layouts --port 3106
```

Open [the gallery](http://127.0.0.1:3106/) and choose a section type. The gallery reads the local layout catalog and uses fictional content, sample artwork and disconnected forms. It writes only to the preview directory. Use `--layouts --build` for a static gallery.

The 168 CMS section names in `layouts.json` share 35 responsive designs. The package registers all 13 section types. The starter handles footers separately. Change the section layout in the CMS to select a design. The gallery shows the CMS name and the design it selects. Similar CMS layouts share a design, including static photo treatments for video headers and scrollable rows for sliders. Tabs use the starter's interactive tab control. FAQs use native disclosures or visible answer cards.

To support another layout name, map its lowercase spelling in `layouts.json` and rebuild the gallery. The preview reports unmapped names. A new layout still renders through its section type on a production site.
