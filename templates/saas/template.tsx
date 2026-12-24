import Diagram from './Diagram';
import Menu from './MegaMenu';
import LibrarySearch, { CategoryToggle } from './LibrarySearch';
import Article from './Article';
import Breadcrumbs from './Breadcrumbs';
import Contact from './Contact';
import Directory, { DirectoryArt } from './Directory';
import Studio from './Studio';
import { Icon } from './Icons';
import { Buttons, Heading, Photo, Rich } from '@/components/parts';
import { Highlights, ProductSection, CallToAction } from './Sections';
import type { EntriesProps } from '@/components/collections';
import type { SectionProps } from '@/components/sections/types';
import type { Json } from '@/lib/snapshot';
import type { Template } from '@/lib/templates/types';
import { image, pageHref, plain, text } from '@/lib/content';
import sectionContracts from './section-contracts.json';

function Hero({ section, site }: SectionProps) {
  const title = text(section.title);
  const words = title.split(/\s+/);
  const photo = image(section);
  const subtitle = text(section.subTitle);
  const description = plain(section.shortDesc);
  const longIntro = subtitle.length > 55;
  return (
    <div className="container">
      <div className="launch">
        <div className="launch-copy">
          {subtitle && !longIntro && <p className="eyebrow">{subtitle}</p>}
          {title && <h1>{words.length >= 5
            ? <>{words.slice(0, -3).join(' ')} <span>{words.slice(-3).join(' ')}</span></>
            : title}</h1>}
          {(longIntro || description) && <p className="lead">
            {[longIntro && subtitle, description].filter(Boolean).join(' ')}
          </p>}
          <Rich html={section.fullDesc} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
        <div className="launch-art">
          {photo ? <img src={photo} alt="" fetchPriority="high" /> : <Studio />}
        </div>
      </div>
      <Highlights groups={section.textGroups} />
    </div>
  );
}

function Banner({ item }: { item: Json }) {
  const layout = String(item.rootModule?.templateLayoutName || item.templateLayoutName).toLowerCase();
  const resource = layout.startsWith('docs') || layout.startsWith('tutorial');
  const directory = layout.startsWith('directory') && item.type !== 'collection-category';
  return (
    <header className="library-head">
      <div className="container">
        <Heading item={item} level={1} />
        {image(item) ? <Photo item={item} /> : directory ? <DirectoryArt /> : resource && (
          <div className="resource-symbol" aria-hidden="true">
            <Icon name={layout === 'docsstyle1' ? 'code' : 'book'} />
            <Icon name="spark" />
          </div>
        )}
      </div>
    </header>
  );
}

function Library({ entries, kind, site, layout }: EntriesProps) {
  const cards = layout === 'docsstyle2' || layout?.startsWith('tutorial');
  const illustrated = cards && entries.length <= 6;
  const listClass = cards ? (illustrated ? 'library walkthroughs' : 'library topics') : 'library reference';
  const terms: string[] = [];
  const topics = new Set<string>();
  const links = entries.map((entry, i) => {
    const title = text(entry.title);
    const category = text(entry.catTitle);
    const subtitle = text(entry.subTitle);
    const description = plain(entry.shortDesc || entry.fullDesc, 155);
    terms.push([title, category, subtitle, description].join(' '));
    if (category) topics.add(category);
    return (
      <li key={entry.id}>
        <a href={pageHref(site.byId[`${kind}-${entry.id}`] ?? '')}>
          {image(entry) ? <Photo item={entry} /> : illustrated
            ? <div className="canvas"><Diagram motif={i % 3} /></div>
            : <Icon name={cards ? 'book' : 'file'} />}
          <div className="abstract">
            {category && <span className="eyebrow">{category}</span>}
            {subtitle && subtitle !== category && <p>{subtitle}</p>}
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          <Icon name="arrow" />
        </a>
      </li>
    );
  });

  if (entries.length < 5) return <ul className={listClass}>{links}</ul>;
  const examples = topics.size > 1 ? Array.from(topics) : entries.map(item => text(item.title)).filter(Boolean);
  return (
    <LibrarySearch terms={terms} examples={examples.slice(0, 3)} layout={listClass}>
      {links}
    </LibrarySearch>
  );
}

export default {
  id: 'saas', professionalStyles: true, appearanceControl: true, siteBranding: true,
  sections: {
    headers: Hero,
    FormStyle5: Contact,
    features_or_services: ProductSection,
    how_does_works: ProductSection,
    logo_clouds_stats: ProductSection,
    cta: CallToAction,
  },
  sectionContracts, Menu, Banner, Breadcrumbs, CategoryToggle, EntryBody: Article,
  collectionLayouts: { directory: Directory },
  collections: { docs: Library, tutorials: Library, tutorial: Library },
} satisfies Template;
