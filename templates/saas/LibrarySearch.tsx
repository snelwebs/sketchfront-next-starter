'use client';

import { useRef, useState, type ReactNode } from 'react';

function normalize(value: string) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
}

export function CategoryToggle({ count }: { count: number }) {
  const [expanded, setExpanded] = useState(false);
  if (count < 5) return null;
  return (
    <button className="category-toggle" type="button" aria-expanded={expanded}
      onClick={() => setExpanded(!expanded)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M3 7h3m5 0h10M3 17h10m5 0h3" /><circle cx="8.5" cy="7" r="2.5" /><circle cx="15.5" cy="17" r="2.5" />
      </svg>
      Categories <span>{count}</span>
    </button>
  );
}

/** The links are rendered on the server. Filtering needs no index service or CMS requests. */
export default function LibrarySearch({ children, terms, examples, layout, label }: {
  children: ReactNode[]; terms: string[]; examples: string[]; layout: string; label?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const words = normalize(query).trim().split(/\s+/);
  const matches = !query ? children : children.filter((_, i) => {
    const entry = normalize(terms[i]);
    return words.every(word => entry.includes(word));
  });

  return (
    <div className="library-browser">
      <div className="library-search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
        </svg>
        <input ref={input} type="search" aria-label={label ? `Search ${label}` : 'Search'} value={query}
          placeholder={label ? `Search ${label}…` : examples.join(', ') + '…'}
          onChange={event => setQuery(event.target.value)} />
        <output aria-live="polite">{matches.length} / {terms.length}</output>
      </div>
      {matches.length ? <ul className={layout}>{matches}</ul> : (
        <div className="suggestions">
          <p role="status">No results</p>
          {examples.map((example, i) => <button key={i} type="button" onClick={() => {
            setQuery(example);
            input.current?.focus();
          }}>{example}</button>)}
          <button type="button" aria-label="Clear search" onClick={() => {
            setQuery('');
            input.current?.focus();
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11a9 9 0 1 1 2 7M3 4v7h7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
