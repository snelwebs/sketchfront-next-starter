/** An entry of a collection or of a page: a way back, photo, title, its facts (custom fields), text, buttons. */
import type { Json, Route, Site } from '@/lib/snapshot';
import { readData } from '@/lib/snapshot';
import { pageHref, text } from '@/lib/content';
import { Buttons, Facts, Photo, Rich } from '@/components/parts';

export default function EntryRoute({ route, site }: { route: Route; site: Site }) {
  const entry = readData<Json>(route.file, {});
  let back = '';
  if (route.collection !== undefined) back = site.byId[`collection-${route.collection}`] ?? '';
  if (route.page !== undefined) back = site.byId[`page-${route.page}`] ?? back;
  if (entry.catId && site.byId[`category-${entry.catId}`]) back = site.byId[`category-${entry.catId}`];
  const backTitle = text(entry.catTitle) || (back ? text(readData<Json>(site.routes[back]?.file, {}).title) : '');
  const facts = (Array.isArray(entry.customFields) ? entry.customFields : [])
    .filter((field: Json) => field && field.value !== null && field.value !== undefined && String(field.value) !== '');

  return (
    <article className="section entry">
      <div className="container narrow">
        {back && backTitle && <p><a className="back" href={pageHref(back)}>← {backTitle}</a></p>}
        {text(entry.subTitle) && <p className="eyebrow">{text(entry.subTitle)}</p>}
        <h1>{text(entry.title)}</h1>
        <Photo item={entry} className="entry-image" alt={text(entry.title)} />
        {facts.length > 0 && (
          <dl className="facts">
            {facts.map((field: Json, i: number) => (
              <div key={field.name ?? i}><dt>{text(field.label)}</dt><dd>{Array.isArray(field.value) ? field.value.join(', ') : text(field.value)}</dd></div>
            ))}
          </dl>
        )}
        <Rich html={text(entry.fullDesc) ? entry.fullDesc : entry.shortDesc} />
        <Facts groups={entry.textGroups} />
        <Buttons groups={entry.linkGroups} site={site} />
      </div>
    </article>
  );
}
