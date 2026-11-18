import { image, plain, shown, text } from '@/lib/content';
import { Heading } from '@/components/parts';
import type { Json } from '@/lib/snapshot';
import type { SectionProps } from './types';

/**
 * Logos (items with a photo and no title), figures (items with a title, e.g. "500+", and a label), and the section's own
 * figures in its text lists (facts: value and label).
 */
export default function LogoCloudsStats({ section }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <div className="stats">
        {Object.values((section.textGroups ?? {}) as Record<string, Json>).filter((row) => text(row?.value)).map((row, i) => (
          <div key={`fact-${i}`} className="stat">
            <strong>{text(row.value)}</strong>
            {text(row.title) && <span>{text(row.title)}</span>}
          </div>
        ))}
        {shown(section.subMenu).map((item, i) => {
          const title = text(item.title);
          const photo = image(item);
          const label = plain(item.subTitle || item.shortDesc);
          // eslint-disable-next-line @next/next/no-img-element
          if (photo && !title) return <img key={item.id ?? i} className="logo" src={photo} alt="" loading="lazy" />;
          return (
            <div key={item.id ?? i} className="stat">
              <strong>{title}</strong>
              {label && <span>{label}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
