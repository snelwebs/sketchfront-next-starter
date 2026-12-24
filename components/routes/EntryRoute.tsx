/** An entry of a collection or of a page: a way back, photo, title, its facts (custom fields), text, buttons. */
import type { Json, Route, Site } from '@/lib/snapshot';
import { readData } from '@/lib/snapshot';
import { pageHref, text } from '@/lib/content';
import { template } from '@/lib/templates/active';
import EntryContent from './EntryContent';

export default function EntryRoute({ route, site }: { route: Route; site: Site }) {
  const entry = readData<Json>(route.file, {});
  let back = '';
  if (route.collection !== undefined) back = site.byId[`collection-${route.collection}`] ?? '';
  if (route.page !== undefined) back = site.byId[`page-${route.page}`] ?? back;
  if (entry.catId && site.byId[`category-${entry.catId}`]) back = site.byId[`category-${entry.catId}`];
  const backTitle = text(entry.catTitle) || (back ? text(readData<Json>(site.routes[back]?.file, {}).title) : '');

  return (
    <article className="section entry">
      <div className="container narrow">
        {!template.Breadcrumbs && back && backTitle && <p><a className="back" href={pageHref(back)}>← {backTitle}</a></p>}
        {text(entry.subTitle) && (!back || text(entry.subTitle) !== backTitle) && <p className="eyebrow">{text(entry.subTitle)}</p>}
        <h1>{text(entry.title)}</h1>
        <EntryContent entry={entry} site={site} photoClass="entry-image" />
      </div>
    </article>
  );
}
