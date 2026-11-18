/**
 * The footer. Its design follows the website's footer layout (settings.footer.layoutName): your own component for that
 * layout (BY_FOOTER_LAYOUT), else its design variant in components/sections/variants.json (footers/<variant>), else
 * the columns. Every design reads footerData(). Same choice as the Hugo starter's partials/footer.html.
 */
import type { ComponentType } from 'react';
import type { Json, Site } from '@/lib/snapshot';
import variantMap from './sections/variants.json';
import { footerData } from './footers/data';
import { FooterBar, FooterCentered, FooterColumns, FooterContact, type FooterProps } from './footers/designs';

/** Your own footers by the website's footer layout name, e.g. { FooterStyle4: MyFooter }. */
export const BY_FOOTER_LAYOUT: Record<string, ComponentType<FooterProps>> = {};

const BY_FOOTER_VARIANT: Record<string, ComponentType<FooterProps>> = {
  'footers/centered': FooterCentered,
  'footers/bar': FooterBar,
  'footers/contact': FooterContact,
};

const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

export default function Footer({ site }: { site: Site }) {
  const layout = String(((site.settings.footer ?? {}) as Json).layoutName ?? '');
  const Design = BY_FOOTER_LAYOUT[layout] ?? BY_FOOTER_VARIANT[VARIANTS[layout.toLowerCase()]] ?? FooterColumns;
  return <Design footer={footerData(site)} />;
}
