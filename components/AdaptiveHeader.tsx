'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

/**
 * Switch to the menu control when the site's links and controls exceed the available width. The professional packages
 * use its own styles (adaptive-header); a package with adaptiveNav styles data-nav-layout itself.
 */
export default function AdaptiveHeader({ children, className = 'site-header adaptive-header' }: { children: ReactNode; className?: string }) {
  const header = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = header.current;
    const bar = element?.querySelector<HTMLElement>('.nav-bar');
    const brand = bar?.querySelector<HTMLElement>('.brand');
    const nav = bar?.querySelector<HTMLElement>('.nav');
    if (!element || !bar || !brand || !nav) return;

    const update = () => {
      if (bar.clientWidth < 861) {
        element.dataset.navLayout = 'compact';
        return;
      }
      // Measure the real links with the single-row styles, including translated labels and controls.
      element.dataset.navLayout = 'wide';
      const barStyle = getComputedStyle(bar);
      const available = bar.clientWidth - parseFloat(barStyle.paddingLeft) - parseFloat(barStyle.paddingRight);
      const controls = Array.from(nav.children, (control) => control.getBoundingClientRect().width);
      const navGap = parseFloat(getComputedStyle(nav).columnGap);
      const navWidth = controls.reduce((width, control) => width + control, 0) + navGap * (controls.length - 1);
      const needed = brand.getBoundingClientRect().width + parseFloat(barStyle.columnGap) + navWidth;
      if (needed > available) element.dataset.navLayout = 'compact';
    };

    const observer = new ResizeObserver(update);
    observer.observe(bar);
    const logo = brand.querySelector('img');
    if (logo) observer.observe(logo);
    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) update(); });
    update();

    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, []);

  return <header ref={header} className={className}>{children}</header>;
}
