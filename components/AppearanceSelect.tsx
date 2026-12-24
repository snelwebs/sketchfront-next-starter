'use client';

import { useLayoutEffect, useState } from 'react';
import './AppearanceSelect.css';
import { appearanceKey } from '@/lib/appearance';

type Appearance = 'site' | 'light' | 'dark';

function apply(choice: Appearance) {
  const root = document.documentElement;
  root.dataset.background = choice === 'site' ? (root.dataset.siteBackground ?? 'light') : choice;
}

export default function AppearanceSelect() {
  const [choice, setChoice] = useState<Appearance>('site');
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(appearanceKey);
      if (stored === 'light' || stored === 'dark') {
        setChoice(stored);
        apply(stored);
      }
    } catch { /* Storage can be disabled. */ }
  }, []);

  return (
    <div role="group" aria-label="Appearance" className="appearance-icons">
      {(['site', 'light', 'dark'] as const).map(value => {
        const label = value === 'site' ? 'Site default' : value === 'light' ? 'Light' : 'Dark';
        return <button key={value} type="button" title={label} aria-label={label}
          aria-pressed={choice === value} onClick={() => {
            setChoice(value);
            apply(value);
            try {
              if (value === 'site') localStorage.removeItem(appearanceKey);
              else localStorage.setItem(appearanceKey, value);
            } catch { /* Apply the choice for this page even without storage. */ }
          }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {value === 'site' ? <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>
              : value === 'light' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
              : <path d="M20.5 13A9 9 0 0 1 11 3.5 9 9 0 1 0 20.5 13Z" />}
          </svg>
        </button>;
      })}
    </div>
  );
}
