/**
 * One section of a page, by its type (subsectionType), wrapped in
 * <section class="section section-<type> layout-<LayoutName>">.
 *
 * To give a design of its own (the website's layoutName, e.g. "FeaturesStyle20"), add a component to BY_LAYOUT: it is
 * used instead of the type's. To change a type for every design, change its component in BY_TYPE.
 */
import type { ComponentType } from 'react';
import AboutOrContacts from './AboutOrContacts';
import Content from './Content';
import Cta from './Cta';
import Faq from './Faq';
import FeaturesOrServices from './FeaturesOrServices';
import FormSection from './FormSection';
import Generic from './Generic';
import Headers from './Headers';
import HowItWorks from './HowItWorks';
import LogoCloudsStats from './LogoCloudsStats';
import PortfolioOrProjects from './PortfolioOrProjects';
import TabsSection from './TabsSection';
import Teams from './Teams';
import Testimonials from './Testimonials';
import type { SectionProps } from './types';

export const BY_TYPE: Record<string, ComponentType<SectionProps>> = {
  headers: Headers,
  about_or_contacts: AboutOrContacts,
  cta: Cta,
  content: Content,
  faq: Faq,
  features_or_services: FeaturesOrServices,
  how_does_works: HowItWorks,
  logo_clouds_stats: LogoCloudsStats,
  portfolio_or_projects: PortfolioOrProjects,
  tabs: TabsSection,
  teams: Teams,
  testimonials_or_reviews: Testimonials,
  form: FormSection,
};

/** Your own designs by the website's layout name, e.g. { FeaturesStyle20: MyFeatures }. */
export const BY_LAYOUT: Record<string, ComponentType<SectionProps>> = {};

export default function Section({ section, site }: SectionProps) {
  const type = String(section.subsectionType || 'generic');
  const layout = String(section.layoutName || 'default');
  const Component = BY_LAYOUT[layout] ?? BY_TYPE[type] ?? Generic;
  return (
    <section className={`section section-${type} layout-${layout}`} id={`section-${section.id}`}>
      <Component section={section} site={site} />
    </section>
  );
}
