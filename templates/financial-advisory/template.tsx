import { ProfessionalBanner, ProfessionalEntries, ProfessionalHero, ProfessionalServices } from '@/components/templates/Professional';
import type { Template } from '@/lib/templates/types';
import sectionContracts from './section-contracts.json';

export default {
  id: 'financial-advisory',
  appearanceControl: true,
  professionalStyles: true,
  sections: { headers: ProfessionalHero, features_or_services: ProfessionalServices },
  sectionContracts,
  collections: { blog: ProfessionalEntries, services: ProfessionalEntries, '': ProfessionalEntries },
  Banner: ProfessionalBanner,
} satisfies Template;
