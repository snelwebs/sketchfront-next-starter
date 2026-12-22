/**
 * The menu: the home page and the pages and collections shown in the menu, with their sub-pages or categories, and the
 * language links (to the same page in each language). On phones it opens with a button (a checkbox: no JavaScript).
 */
import { linkProps } from '@/lib/links';
import type { Json, Site } from '@/lib/snapshot';
import AppearanceSelect from './AppearanceSelect';
import AdaptiveHeader from './AdaptiveHeader';
import { template } from '@/lib/templates/active';
import type { MenuItem } from '@/lib/templates/types';
import { addressIn } from '@/lib/snapshot';
import { href, pageHref, text } from '@/lib/content';

const KIND: Record<string, string> = { page: 'page', 'sub-page': 'page', collection: 'collection', 'collection-category': 'category' };

export default function Nav({ site, current }: { site: Site; current: string }) {
  const s = site.settings;
  const home = site.prefix || '/';
  const darkLogo = template.siteBranding && s.siteLogo && text(s.siteLogoDark);
  const action = template.siteBranding && s.headerButton;
  const target = action && href(action.url, site.prefix);
  const addressOf = (item: Json) => site.byId[`${KIND[item.type] ?? 'page'}-${item.id}`];
  const siteName = text(s.siteName) || site.website;
  // The top level of navigation.json is flat (the home page and its children side by side); deeper levels are nested in
  // subMenu (a page's sub-pages, a collection's categories).
  function links(list: Json[], top = false): MenuItem[] {
    return list.filter(item => item.showInNavigation === 'yes' && addressOf(item)).map(item => ({
      title: text(item.title),
      address: addressOf(item),
      children: (!top || item.parentId !== null) && Array.isArray(item.subMenu) ? links(item.subMenu) : [],
    }));
  }
  const items = links(site.navigation ?? [], true);
  const Menu = template.Menu;

  const bar = (
    <div className="container nav-bar">
      <a className="brand" href={pageHref(home)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {s.siteLogo ? <img src={s.siteLogo} alt={siteName} height={40} /> : siteName}
        {darkLogo && <img className="brand-dark" src={darkLogo} alt={siteName} height={40} />}
      </a>
      <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-label="Menu" aria-controls="site-nav" />
      <label htmlFor="nav-toggle" className="nav-burger" aria-hidden="true"><span /><span /><span /></label>
      <nav id="site-nav" className="nav" aria-label="Main">
        {Menu ? <Menu items={items} site={site} current={current} /> : <ul>
          {items.map((item) => (
            <li key={item.address} className={item.children.length ? 'has-children' : undefined}>
              <a href={pageHref(item.address)} aria-current={item.address === current ? 'page' : undefined}>{item.title}</a>
              {item.children.length > 0 && (
                <ul>
                  {item.children.map(child => (
                    <li key={child.address}><a href={pageHref(child.address)} aria-current={child.address === current ? 'page' : undefined}>{child.title}</a></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>}
        {site.languages.length > 1 && (
          <ul className="languages" aria-label="Language">
            {site.languages.map((language) => (
              <li key={language.code}>
                <a href={pageHref(addressIn(site, current, language.code))} hrefLang={language.code} lang={language.code}
                  aria-current={language.code === site.lang ? 'true' : undefined} title={language.nativeName ?? language.name ?? undefined}>
                  {language.code.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        )}
        {template.appearanceControl && <AppearanceSelect />}
        {target && text(action.text) && (
          <a className="nav-action" {...linkProps(target)}>
            {text(action.text)}
          </a>
        )}
      </nav>
    </div>
  );

  if (template.professionalStyles) return <AdaptiveHeader>{bar}</AdaptiveHeader>;
  return template.adaptiveNav ? <AdaptiveHeader className="site-header">{bar}</AdaptiveHeader> : <header className="site-header">{bar}</header>;
}
