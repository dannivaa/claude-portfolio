'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

let leaving: HTMLElement | undefined;

/**
 * Puts a page React is about to remove into a layer that fades out over the next one.
 * The layer takes no clicks, and a newer page change drops it straight away.
 */
function fadeOut(page: HTMLElement) {
  const { clientWidth } = document.documentElement;
  const top = page.getBoundingClientRect().top + window.scrollY;
  const scroll = window.scrollY;
  const { opacity } = getComputedStyle(page);
  // Moving an element restarts its CSS animations, so note where each one is
  const playing = page.getAnimations({ subtree: true }).map((animation) => {
    const { target, pseudoElement } = animation.effect as KeyframeEffect;
    return { target, pseudoElement, name: (animation as CSSAnimation).animationName, time: animation.currentTime };
  });

  // After React has taken the page out; still in the document means it was only an effect re-run
  queueMicrotask(() => {
    leaving?.remove();
    leaving = undefined;
    if (page.isConnected) return;

    // A scroll container rather than an offset, so sticky parts stay where they were
    const layer = document.createElement('div');
    layer.className = 'page-leaving';
    layer.inert = true;
    layer.style.width = `${clientWidth}px`;
    layer.style.setProperty('--from', opacity);
    // Not padding on the layer: sticky parts would sit that much lower
    page.style.marginTop = `${top}px`;
    layer.append(page);
    document.body.append(layer);
    layer.scrollTop = scroll;
    leaving = layer;

    for (const animation of page.getAnimations({ subtree: true })) {
      const { target, pseudoElement } = animation.effect as KeyframeEffect;
      const before = playing.find(
        (p) =>
          p.target === target &&
          p.pseudoElement === pseudoElement &&
          p.name === (animation as CSSAnimation).animationName,
      );
      if (before) animation.currentTime = before.time;
    }

    layer.addEventListener('animationend', (e) => {
      if (e.target === layer) layer.remove();
    });
  });
}

/**
 * Crossfades page content on navigation: the old page fades out while the new one fades in
 * (`page-in` and `page-out` in style.css). Done by hand because the View Transitions API
 * swallows every click until its animation ends, so quick clicks between pages got lost.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = ref.current;
    return () => {
      if (page && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) fadeOut(page);
    };
  }, []);

  return (
    <div className="page-transition" ref={ref}>
      {children}
    </div>
  );
}
