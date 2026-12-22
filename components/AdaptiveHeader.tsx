import type { ReactNode } from 'react';
import { appearanceKey } from '@/lib/appearance';

/**
 * The exported pages use ordinary links. Run directly after the menu markup so the
 * first paint already has the right layout, even before React starts.
 */
const headerScript = `(() => {
  const header = document.currentScript.parentElement;
  const bar = header.querySelector('.nav-bar');
  const brand = bar.querySelector('.brand');
  const nav = bar.querySelector('.nav');
  const appearance = nav.querySelector('.appearance-select');
  if (appearance) {
    try {
      const saved = localStorage.getItem(${JSON.stringify(appearanceKey)});
      if (saved === 'light' || saved === 'dark') appearance.value = saved;
    } catch {}
  }

  function update() {
    if (bar.clientWidth < 861) {
      header.dataset.navLayout = 'compact';
      return;
    }
    header.dataset.navLayout = 'wide';
    const style = getComputedStyle(bar);
    const available = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const gap = parseFloat(getComputedStyle(nav).columnGap);
    let needed = brand.getBoundingClientRect().width + parseFloat(style.columnGap) + gap * (nav.childElementCount - 1);
    for (const control of nav.children) needed += control.getBoundingClientRect().width;
    if (needed > available) header.dataset.navLayout = 'compact';
  }

  update();
  const observer = new ResizeObserver(update);
  observer.observe(bar);
  brand.querySelectorAll('img').forEach(image => observer.observe(image));
  document.fonts.ready.then(update);
})();`;

export default function AdaptiveHeader({ children, className = 'site-header adaptive-header' }: { children: ReactNode; className?: string }) {
  return (
    <header className={className} suppressHydrationWarning>
      {children}
      <script dangerouslySetInnerHTML={{ __html: headerScript }} />
    </header>
  );
}
