import { plain, shown, text } from '@/lib/content';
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
            <figcaption>
              {text(item.subTitle) && <span className="eyebrow">{text(item.subTitle)}</span>}
              {text(item.title) && <strong>{text(item.title)}</strong>}
              {plain(item.shortDesc || item.fullDesc) && <span className="caption-text">{plain(item.shortDesc || item.fullDesc)}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
