import type { ComponentType } from 'react';
import type { EntriesProps } from '@/components/collections';
import type { SectionProps } from '@/components/sections/types';
import type { Json, Route, Site } from '@/lib/snapshot';

export type SectionContract = { section: string[]; items: string[]; requiresAny: string[] };

export type MenuItem = { title: string; address: string; children: MenuItem[] };
export type MenuProps = { items: MenuItem[]; site: Site; current: string };

export type CollectionLayoutProps = {
  site: Site;
  address: string;
  item: Json;
  root: Json;
  categories: { category: Json; path: string; depth: number }[];
  entries: Json[];
  family: string;
  layout: string;
};

export type Template = {
  id: string;
  appearanceControl?: boolean;
  /** Render the optional CMS header action and alternate dark logos. */
  siteBranding?: boolean;
  /** Show the whole menu in one row only when it fits, else the menu button (AdaptiveHeader.tsx, without the professional styles). */
  adaptiveNav?: boolean;
  professionalStyles?: boolean;
  /** Render the primary link list inside the shared adaptive header. */
  Menu?: ComponentType<MenuProps>;
  sections?: Record<string, ComponentType<SectionProps>>;
  sectionContracts?: Record<string, SectionContract>;
  /** The trail also provides the entry's link back to its parent. */
  Breadcrumbs?: ComponentType<{ route: Route; site: Site; address: string }>;
  /** Override the collection body, including categories and description, by family. */
  collectionLayouts?: Record<string, ComponentType<CollectionLayoutProps>>;
  collections?: Record<string, ComponentType<EntriesProps>>;
  /** Optional disclosure control inside the collection's category navigation. */
  CategoryToggle?: ComponentType<{ count: number }>;
  /** Optional formatting for the rich text inside entries and inline answers. */
  EntryBody?: ComponentType<{ html: unknown; website: string }>;
  Banner?: ComponentType<{ item: Json }>;
};
