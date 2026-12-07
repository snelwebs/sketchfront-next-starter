import type { ComponentType } from 'react';
import type { EntriesProps } from '@/components/collections';
import type { SectionProps } from '@/components/sections/types';
import type { Json } from '@/lib/snapshot';

export type SectionContract = { section: string[]; items: string[]; requiresAny: string[] };

export type Template = {
  id: string;
  appearanceControl?: boolean;
  /** Show the whole menu in one row only when it fits, else the menu button (AdaptiveHeader.tsx, without the professional styles). */
  adaptiveNav?: boolean;
  professionalStyles?: boolean;
  sections?: Record<string, ComponentType<SectionProps>>;
  sectionContracts?: Record<string, SectionContract>;
  collections?: Record<string, ComponentType<EntriesProps>>;
  Banner?: ComponentType<{ item: Json }>;
};
