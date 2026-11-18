/**
 * One section of a page. The component, first found: BY_LAYOUT[layoutName] (a design of your own for one of the
 * website's layouts, e.g. "FeaturesStyle20"), BY_TYPE[subsectionType], Generic.
 *
 * Every component has a contract in contracts.json (same key): what it shows. The section is left out when the
 * contract requires content it does not have (requiresAny), as Sketchfront's own website does; a <template> marker
 * records why (for npm run check:content). Otherwise the component is followed by Extras: the content it does not
 * show. Wrapped in <section class="section section-<type> layout-<LayoutName>">. docs/TEMPLATE_GUIDE.md.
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
import Extras from './Extras';
import contracts from './contracts.json';
import { has } from '@/lib/content';
import type { SectionProps } from './types';

export type Contract = { section: string[]; items: string[]; requiresAny: string[] };
const CONTRACTS = contracts as unknown as Record<string, Contract>;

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
  const key = BY_LAYOUT[layout] ? layout : BY_TYPE[type] ? type : 'generic';
  const Component = BY_LAYOUT[layout] ?? BY_TYPE[type] ?? Generic;
  const contract = CONTRACTS[key];
  if (!contract) throw new Error(`No contract for the section component "${key}": add it to components/sections/contracts.json (docs/TEMPLATE_GUIDE.md).`);
  if (contract.requiresAny.length && !contract.requiresAny.some((field) => has(section, field))) {
    return <template data-hidden-section={String(section.id)} data-template={key} data-reason={`needs ${contract.requiresAny.join(' or ')}`} />;
  }
  return (
    <section className={`section section-${type} layout-${layout}`} id={`section-${section.id}`} data-template={key}>
      <Component section={section} site={site} />
      <Extras section={section} site={site} shows={contract.section} />
    </section>
  );
}
