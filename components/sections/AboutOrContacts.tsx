import { image, shown } from '@/lib/content';
import { Buttons, Card, Facts, Heading, Photo, Rich } from '@/components/parts';
import type { SectionProps } from './types';

/** Text and photo side by side, contact details and buttons; items as cards below. */
export default function AboutOrContacts({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <>
      <div className={`container split${image(section) ? '' : ' no-image'}`}>
        <div>
          <Heading item={section} />
          <Rich html={section.fullDesc} />
          <Facts groups={section.textGroups} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
        <Photo item={section} className="section-image" />
      </div>
      {items.length > 0 && (
        <div className="container"><div className="grid cards">{items.map((item, i) => <Card key={item.id ?? i} item={item} site={site} />)}</div></div>
      )}
    </>
  );
}
