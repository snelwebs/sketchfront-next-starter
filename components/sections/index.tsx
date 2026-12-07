/**
 * One section of a page. The component, first found: BY_LAYOUT[layoutName] (a design of your own for one of the
 * website's layouts, e.g. "FeaturesStyle20"), the layout's design variant (variants.json → BY_VARIANT),
 * BY_TYPE[subsectionType], Generic.
 *
 * Every component has a contract in contracts.json (same key): what it shows. The section is left out when the
 * contract requires content it does not have (requiresAny), as Sketchfront's own website does; a <template> marker
 * records why (for npm run check:content). Otherwise the component is followed by Extras: the content it does not
 * show. Wrapped in <section class="section section-<type> layout-<LayoutName>">. docs/TEMPLATE_GUIDE.md.
 */
import { template } from '@/lib/templates/active';
import type { SectionContract } from '@/lib/templates/types';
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
import variantMap from './variants.json';
import { CtaCard, CtaSplit, AboutStory, TeamsCards, StepsTimeline, StepsSplit, FeaturesRows, FeaturesIcons } from './variants/batch1';
import {
  TestimonialsFeatured, TestimonialsList, HeaderSplit, HeaderCentered, HeaderCards, FaqColumns, FaqSplit, StatsBand,
  ProjectRows, ContentAside, ContentNote, FormCentered, FormPhoto,
} from './variants/batch2';
import contracts from './contracts.json';
import { has } from '@/lib/content';
import type { SectionProps } from './types';

export type Contract = SectionContract;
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

/**
 * Design variants: a few designs per type, each of Sketchfront's layouts mapped to the closest one in variants.json
 * (lower-case layout name → "<type>/<variant>", or "default" for the type's own component). Same map and designs as
 * the Hugo starter.
 */
export const BY_VARIANT: Record<string, ComponentType<SectionProps>> = {
  'cta/card': CtaCard,
  'cta/split': CtaSplit,
  'about_or_contacts/story': AboutStory,
  'teams/cards': TeamsCards,
  'how_does_works/timeline': StepsTimeline,
  'how_does_works/split': StepsSplit,
  'features_or_services/rows': FeaturesRows,
  'features_or_services/icons': FeaturesIcons,
  'testimonials_or_reviews/featured': TestimonialsFeatured,
  'testimonials_or_reviews/list': TestimonialsList,
  'headers/split': HeaderSplit,
  'headers/centered': HeaderCentered,
  'headers/cards': HeaderCards,
  'faq/columns': FaqColumns,
  'faq/split': FaqSplit,
  'logo_clouds_stats/band': StatsBand,
  'portfolio_or_projects/rows': ProjectRows,
  'content/aside': ContentAside,
  'content/note': ContentNote,
  'form/centered': FormCentered,
  'form/photo': FormPhoto,
};
const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

/** Your own designs by the website's layout name, e.g. { FeaturesStyle20: MyFeatures }: used before the variants. */
export const BY_LAYOUT: Record<string, ComponentType<SectionProps>> = {};

/** Which component draws a section, its contract, and whether the section is shown (also used by the page's section navigation). */
export function chooseSection(section: SectionProps['section']) {
  const type = String(section.subsectionType || 'generic');
  const layout = String(section.layoutName || 'default');
  const variant = VARIANTS[layout.toLowerCase()];
  const packageSections = template.sections ?? {};
  const packageKey = [layout, variant, type].find((key) => key && Object.hasOwn(packageSections, key));
  const usePackage = !BY_LAYOUT[layout] && packageKey !== undefined;
  const key = usePackage ? packageKey : BY_LAYOUT[layout] ? layout : variant && BY_VARIANT[variant] ? variant : BY_TYPE[type] ? type : 'generic';
  const Component = usePackage ? packageSections[key] : BY_LAYOUT[layout] ?? BY_VARIANT[key] ?? BY_TYPE[type] ?? Generic;
  const contract = usePackage ? template.sectionContracts?.[key] : CONTRACTS[key];
  if (!contract) throw new Error(`No contract for section "${key}" in ${usePackage ? template.id : 'the starter'} (docs/TEMPLATE_GUIDE.md).`);
  const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
  return { type, layout, key, Component, contract, show };
}

export default function Section({ section, site }: SectionProps) {
  const { type, layout, key, Component, contract, show } = chooseSection(section);
  if (!show) {
    return <template data-hidden-section={String(section.id)} data-template={key} data-reason={`needs ${contract.requiresAny.join(' or ')}`} />;
  }
  return (
    <section className={`section section-${type} layout-${layout}`} id={`section-${section.id}`} data-template={key}>
      <Component section={section} site={site} />
      <Extras section={section} site={site} shows={contract.section} />
    </section>
  );
}
