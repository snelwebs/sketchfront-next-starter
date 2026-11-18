import { shown, text } from '@/lib/content';
import { Heading, Photo } from '@/components/parts';
import type { SectionProps } from './types';

/** Projects: a photo grid with captions. */
export default function PortfolioOrProjects({ section }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <div className="grid gallery">
        {shown(section.subMenu).map((item, i) => (
          <figure key={item.id ?? i} className="gallery-item">
            <Photo item={item} />
            {text(item.title) && <figcaption>{text(item.title)}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  );
}
