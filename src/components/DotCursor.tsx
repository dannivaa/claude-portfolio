'use client';

import { useEffect, useRef } from 'react';

const CLICKABLE = 'a[href], button:not(:disabled), summary, label, [role="button"]';

/**
 * The favicon's dot in place of the mouse pointer. It grows and turns see-through over
 * anything clickable. The system pointer is only hidden once a mouse has moved, so touch
 * screens and pages without JavaScript never lose it, and it comes back over embeds,
 * which don't report the mouse to the page.
 */
export function DotCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current;
    if (!dot) return;
    const root = document.documentElement;

    const hide = () => root.classList.remove('has-dot-cursor');

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return hide();
      // composedPath sees into the booking popup's shadow DOM, where e.target stops at its host
      const target = e.composedPath()[0];
      if (!(target instanceof Element) || target.tagName === 'IFRAME') return hide();
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      dot.classList.toggle('is-over-link', target.closest(CLICKABLE) !== null);
      root.classList.add('has-dot-cursor');
    };

    // pointerover also fires when the page scrolls or changes under a still mouse
    const options = { passive: true };
    window.addEventListener('pointermove', onMove, options);
    window.addEventListener('pointerover', onMove, options);
    root.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onMove);
      root.removeEventListener('pointerleave', hide);
      hide();
    };
  }, []);

  return <div ref={ref} className="dot-cursor" aria-hidden="true" />;
}
