'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Native disclosures handle taps and keyboard activation even before hydration. */
export default function MenuList({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const menu = list.current!;
    const nav = menu.closest('nav')!;
    const header = menu.closest('header')!;
    const toggle = header.querySelector<HTMLInputElement>('.nav-toggle')!;
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const active = () => menu.querySelector<HTMLDetailsElement>('details[open]');
    const hasKeyboardFocus = () => active()?.querySelector('.mega-panel :focus-visible');
    let timer: number | undefined;
    let preview: HTMLDetailsElement | undefined;

    function close() {
      window.clearTimeout(timer);
      preview = undefined;
      const group = active();
      if (group) group.open = false;
    }

    for (const group of menu.querySelectorAll('details')) {
      group.addEventListener('toggle', () => {
        if (group.open && header.dataset.navLayout !== 'wide') {
          // Keep the new choices in view without scrolling the page underneath.
          nav.scrollTop += group.getBoundingClientRect().top - nav.getBoundingClientRect().top - 8;
        }
      }, options);
      group.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || header.dataset.navLayout !== 'wide') return;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          if (group.open || hasKeyboardFocus()) return;
          group.open = true;
          preview = group;
        }, 120);
      }, options);
      group.addEventListener('pointerleave', event => {
        if (event.pointerType !== 'mouse' || header.dataset.navLayout !== 'wide') return;
        window.clearTimeout(timer);
        // The pointer can cross another trigger before that one has opened.
        timer = window.setTimeout(() => {
          if (!hasKeyboardFocus()) close();
        }, 180);
      }, options);
      group.querySelector('summary')!.addEventListener('click', event => {
        window.clearTimeout(timer);
        // A click following hover should keep the newly revealed links available.
        if (event.detail && group === preview && group.open) event.preventDefault();
        preview = undefined;
      }, options);
    }

    function dismiss(event: Event) {
      const target = event.target as Node;
      // On phones, collapsing a section on pointerdown can shift the tapped link.
      if (header.dataset.navLayout !== 'wide' && header.contains(target)) return;
      if (!active()?.contains(target)) close();
      if (!header.contains(target)) toggle.checked = false;
    }
    document.addEventListener('pointerdown', dismiss, options);
    document.addEventListener('focusin', dismiss, options);
    toggle.addEventListener('change', close, options);
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const group = active();
      close();
      if (group) group.querySelector('summary')?.focus();
      else if (toggle.checked) {
        toggle.checked = false;
        toggle.focus();
      }
    }, options);

    // The full menu and the compact menu share markup. Discard stale open
    // states when a rotation or a width change switches between the layouts.
    let layout = header.dataset.navLayout;
    const observer = new MutationObserver(() => {
      if (layout === header.dataset.navLayout) return;
      layout = header.dataset.navLayout;
      toggle.checked = false;
      close();
    });
    observer.observe(header, { attributes: true, attributeFilter: ['data-nav-layout'] });

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      listeners.abort();
    };
  }, []);

  return <ul className="mega-menu" ref={list}>{children}</ul>;
}
