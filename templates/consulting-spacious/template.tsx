import type { SectionContract, Template } from '@/lib/templates/types';
import sectionContracts from './section-contracts.json';
import {
  SpaciousAbout,
  SpaciousBanner,
  SpaciousContent,
  SpaciousCta,
  SpaciousFaq,
  SpaciousHero,
  SpaciousIndex,
  SpaciousProjects,
  SpaciousQuotes,
  SpaciousServices,
  SpaciousStats,
  SpaciousSteps,
  SpaciousTeam,
} from './sections';

/**
 * Consulting Spacious: keyed by section type, so every layout of these types uses the package. Types the package
 * leaves out, the menu, footer and page/entry routes stay with the starter and receive the package styles.
 */
export default {
  id: 'consulting-spacious',
  professionalStyles: true,
  appearanceControl: true,
  sections: {
    headers: SpaciousHero,
    features_or_services: SpaciousServices,
    cta: SpaciousCta,
    about_or_contacts: SpaciousAbout,
    how_does_works: SpaciousSteps,
    testimonials_or_reviews: SpaciousQuotes,
    logo_clouds_stats: SpaciousStats,
    teams: SpaciousTeam,
    faq: SpaciousFaq,
    content: SpaciousContent,
    portfolio_or_projects: SpaciousProjects,
  },
  sectionContracts: sectionContracts as unknown as Record<string, SectionContract>,
  collections: { blog: SpaciousIndex, services: SpaciousIndex, '': SpaciousIndex },
  Banner: SpaciousBanner,
} satisfies Template;
