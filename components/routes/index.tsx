/** One web address, by the kind of its route: page, collection, category, entry, page-entry. */
import type { Route, Site } from '@/lib/snapshot';
import { template } from '@/lib/templates/active';
import PageRoute from './PageRoute';
import CollectionRoute from './CollectionRoute';
import EntryRoute from './EntryRoute';

type Props = { route: Route; site: Site; address: string };

export default function RouteView(props: Props) {
  const Breadcrumbs = template.Breadcrumbs;
  return (
    <>
      {Breadcrumbs && props.address !== (props.site.prefix || '/') && <Breadcrumbs {...props} />}
      <RouteContent {...props} />
    </>
  );
}

function RouteContent({ route, site, address }: Props) {
  switch (route.kind) {
    case 'page':
      return <PageRoute route={route} site={site} address={address} />;
    case 'collection':
    case 'category':
      return <CollectionRoute route={route} site={site} address={address} />;
    case 'entry':
    case 'page-entry':
      return <EntryRoute route={route} site={site} />;
    default:
      return null;
  }
}
