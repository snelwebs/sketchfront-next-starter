import type { CSSProperties } from 'react';
import { image } from '@/lib/content';
import { Buttons, Facts, Heading } from '@/components/parts';
import type { SectionProps } from './types';

/** Hero: photo behind, the main heading, buttons, facts. */
export default function Headers({ section, site }: SectionProps) {
  const photo = image(section);
  return (
    <>
      <div className={`hero${photo ? ' has-image' : ''}`} style={photo ? ({ '--hero-image': `url("${photo.replace(/"/g, '%22')}")` } as CSSProperties) : undefined}>
        <div className="container">
          <Heading item={section} level={1} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
      </div>
      {section.textGroups && <div className="container hero-facts"><Facts groups={section.textGroups} /></div>}
    </>
  );
}
