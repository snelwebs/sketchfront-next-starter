import { shown, text } from '@/lib/content';
import { Heading, Photo, Rich } from '@/components/parts';
import Tabs from '@/components/Tabs';
import type { SectionProps } from './types';

/** Tabs: each item a panel (without JavaScript: panels one below the other). */
export default function TabsSection({ section }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container">
      <Heading item={section} center />
      <Tabs
        titles={items.map((item) => text(item.title))}
        panels={items.map((item, i) => (
          <div key={item.id ?? i}>
            {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
            <Rich html={item.fullDesc || item.shortDesc} />
            <Photo item={item} className="section-image" />
          </div>
        ))}
      />
    </div>
  );
}
