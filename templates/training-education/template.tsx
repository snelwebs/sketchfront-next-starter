import { Buttons, Facts, Heading, Rich } from '@/components/parts';
import type { SectionProps } from '@/components/sections/types';
import { ProfessionalBanner, ProfessionalEntries } from '@/components/templates/Professional';
import { TrainingSection, Items, layoutFor } from './Sections';
import { image } from '@/lib/content';
import type { Template } from '@/lib/templates/types';
import sectionContracts from './section-contracts.json';

function TrainingHero({ section, site }: SectionProps) {
  const photo = image(section);
  if (layoutFor(section) === 'panorama') {
    return (
      <div className="academy" data-design="panorama">
        <div className="campus">
          {photo && <img className="campus-image" src={photo} alt="" fetchPriority="high" />}
          <div className="container campus-copy">
            <Heading item={section} level={1} />
            <Rich html={section.fullDesc} />
            <Buttons groups={section.linkGroups} site={site} />
          </div>
        </div>
        <div className="container campus-highlights">
          <Facts groups={section.textGroups} />
          <Items section={section} site={site} />
        </div>
      </div>
    );
  }
  return (
    <div className="container academy" data-design={layoutFor(section)}>
      <div className="academy-intro">
        <div>
          <Heading item={section} level={1} />
          <Rich html={section.fullDesc} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
        {photo && (
          <div className="academy-photo" aria-hidden="true">
            <img src={photo} alt="" fetchPriority="high" />
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
              <path d="M6 22 32 10l26 12-26 12zM16 27v15q16 13 32 0V27M58 22v20" />
            </svg>
          </div>
        )}
      </div>
      <Facts groups={section.textGroups} />
      <Items section={section} site={site} />
    </div>
  );
}

export default {
  id: 'training-education',
  professionalStyles: true,
  adaptiveNav: true,
  appearanceControl: true,
  sections: Object.fromEntries(Object.keys(sectionContracts).map(type => [type, type === 'headers' ? TrainingHero : TrainingSection])),
  sectionContracts,
  collections: { blog: ProfessionalEntries, services: ProfessionalEntries, '': ProfessionalEntries },
  Banner: ProfessionalBanner,
} satisfies Template;
