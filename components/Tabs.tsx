'use client';
/** Tabs: one panel shown at a time. In the built HTML (before the page's script runs, or without it) every panel is shown. */
import { useEffect, useId, useState, type ReactNode } from 'react';

export default function Tabs({ titles, panels }: { titles: string[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const id = useId();
  useEffect(() => setReady(true), []);
  if (panels.length < 2) return <>{panels}</>;
  return (
    <div className="tabs">
      {ready && (
        <div className="tab-list" role="tablist">
          {titles.map((title, i) => (
            <button key={i} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`}
              aria-selected={active === i} onClick={() => setActive(i)}>
              {title || `${i + 1}`}
            </button>
          ))}
        </div>
      )}
      {panels.map((panel, i) => (
        <div key={i} id={`${id}-panel-${i}`} className="tab-panel" role={ready ? 'tabpanel' : undefined}
          aria-labelledby={ready ? `${id}-tab-${i}` : undefined} hidden={ready && active !== i}>
          {!ready && titles[i] && <h3>{titles[i]}</h3>}
          {panel}
        </div>
      ))}
    </div>
  );
}
