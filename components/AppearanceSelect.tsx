'use client';

import { useEffect, useState } from 'react';

const key = 'sketchfront-appearance';
type Appearance = 'site' | 'light' | 'dark';

function apply(choice: Appearance) {
  const root = document.documentElement;
  root.dataset.siteBackground ??= root.dataset.background;
  root.dataset.background = choice === 'site' ? root.dataset.siteBackground : choice;
}

export default function AppearanceSelect() {
  const [choice, setChoice] = useState<Appearance>('site');
  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored === 'light' || stored === 'dark') {
        setChoice(stored);
        apply(stored);
      }
    } catch { /* Storage can be disabled. */ }
  }, []);

  return (
    <select aria-label="Appearance" className="appearance-select" value={choice} onChange={(event) => {
      const next = event.target.value as Appearance;
      setChoice(next);
      apply(next);
      try {
        if (next === 'site') localStorage.removeItem(key);
        else localStorage.setItem(key, next);
      } catch { /* Apply the choice for this page even without storage. */ }
    }}>
      <option value="site">Site default</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
