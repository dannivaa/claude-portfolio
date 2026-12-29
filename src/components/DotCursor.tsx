'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const CLICKABLE = 'a[href], button:not(:disabled), summary, label, [role="button"]';

/** Put data-cursor="case-study" on an element to turn the dot into the "View case study" badge over it. */
const CASE_STUDY = '[data-cursor="case-study"]';

// The viewBox is cropped to the icon's stroke bounds (paths span 3–21 × 6–18, +1 for half
// the 2px stroke) so the badge's gap and padding measure from visible ink.
const eyeIcon = (
  <svg width="13.125" height="9.1875" viewBox="2 5 20 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
  </svg>
);

/**
 * A dot in the favicon's blue in place of the mouse pointer. It shrinks slightly over
 * anything clickable and on click, and opens into a badge over case studies. The system pointer is only
 * hidden once a mouse has moved, so touch screens and pages without JavaScript never lose
 * it, and it comes back over embeds, which don't report the mouse to the page.
 */
export function DotCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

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
      dot.classList.toggle('is-badge', target.closest(CASE_STUDY) !== null);
      root.classList.add('has-dot-cursor');
    };

    // pointerover also fires when the page scrolls or changes under a still mouse
    const options = { passive: true };
    window.addEventListener('pointermove', onMove, options);
    window.addEventListener('pointerover', onMove, options);
    root.addEventListener('pointerleave', hide);
    // Dragging a link or image: the browser stops reporting the mouse and shows its own pointer
    window.addEventListener('pointercancel', hide);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onMove);
      root.removeEventListener('pointerleave', hide);
      window.removeEventListener('pointercancel', hide);
      hide();
    };
  }, []);

  // Opening a case study removes the card without the mouse ever leaving it
  useEffect(() => {
    ref.current?.classList.remove('is-over-link', 'is-badge');
  }, [pathname]);

  return (
    <div ref={ref} className="dot-cursor" aria-hidden="true">
      <div className="dot-cursor-shape">
        <span className="dot-cursor-label">
          {eyeIcon}
          View case study
        </span>
      </div>
    </div>
  );
}
