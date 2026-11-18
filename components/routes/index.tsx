/** One web address, by the kind of its route: page, collection, category, entry, page-entry. */
import type { Route, Site } from '@/lib/snapshot';
import PageRoute from './PageRoute';
import CollectionRoute from './CollectionRoute';
import EntryRoute from './EntryRoute';

export default function RouteView({ route, site, address }: { route: Route; site: Site; address: string }) {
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
