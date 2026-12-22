import { useId } from 'react';
import { Facts, Heading, Photo, Rich } from '@/components/parts';
import type { SectionProps } from '@/components/sections/types';
import { SectionForm } from '@/components/sections/variants/batch2';
import { image } from '@/lib/content';

function MailIllustration() {
  const id = useId();
  return (
    <svg className="mail-art" viewBox="0 0 420 258" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2=".95" y2="1">
          <stop stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--violet)" />
        </linearGradient>
        <pattern id={`${id}-dots`} width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="currentColor" />
        </pattern>
      </defs>
      <ellipse cx="187" cy="140" rx="182" ry="111" fill={`url(#${id}-dots)`} opacity=".24" />
      <path d="M5 169C49 195 79 141 66 137S46 174 100 149M221 86C295 3 321 129 267 93C250 82 281 37 353 49"
        stroke="currentColor" strokeDasharray="5 6" strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(-8 173 158)" className="mail-envelope">
        <path d="M72 120 161 51Q173 42 185 51L274 120V208Q274 222 260 222H86Q72 222 72 208Z" fill="var(--indigo)" />
        <rect x="95" y="71" width="156" height="128" rx="10" fill="white" stroke="#d9d8fa" />
        <g strokeLinecap="round" strokeWidth="7">
          <path d="M116 95H153" stroke="var(--primary)" />
          <path d="M116 114H229M116 130H207" stroke="#dddff5" />
        </g>
        <path d="M72 120 173 179 274 120V208Q274 222 260 222H86Q72 222 72 208Z" fill={`url(#${id})`} />
        <path d="M72 120 173 179 274 120V208Q274 222 260 222H86Q72 222 72 208Z" fill="white" opacity=".22" />
        <path d="M76 218 161 161Q173 153 185 161L270 218Q266 222 260 222H86Q80 222 76 218Z" fill={`url(#${id})`} />
        <path d="M76 218 161 161Q173 153 185 161L270 218" stroke="white" strokeOpacity=".4" strokeWidth="2" />
      </g>
      <g strokeLinejoin="round" strokeWidth="2">
        <path d="m308 49 81-34-22 81-26-27-15 9 2-17Z" fill={`url(#${id})`} stroke="var(--indigo)" />
        <path d="m328 61 61-46-48 54-15 9Z" fill="white" fillOpacity=".72" />
      </g>
      <path d="M51 47q1 14 15 15-14 1-15 15-1-14-15-15 14-1 15-15M320 148q1 20 21 21-20 1-21 21-1-20-21-21 20-1 21-21" fill="currentColor" />
    </svg>
  );
}

export default function Contact({ section, site }: SectionProps) {
  return (
    <div className="container contact-panel">
      <div>
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        {image(section) ? <Photo item={section} className="section-image" /> : <MailIllustration />}
      </div>
      <div>
        <SectionForm section={section} site={site} />
        <Facts groups={section.textGroups} />
      </div>
    </div>
  );
}
