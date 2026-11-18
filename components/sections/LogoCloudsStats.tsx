import { image, plain, shown, text } from '@/lib/content';
import { Heading } from '@/components/parts';
import type { SectionProps } from './types';

/** Logos (items with a photo and no title) or figures (items with a title, e.g. "500+", and a label). */
export default function LogoCloudsStats({ section }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <div className="stats">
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
