'use client';

import { SideDot } from '@/components/SideDot';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

export type TocItem = { id: string; label: string };

const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

/**
 * Sticky "on this page" list beside the case study article. The section crossing the
 * upper third of the viewport is the current one; its link turns blue and the dot glides to it.
 * Clicking a link glides to its section rather than jumping.
 */
export function CsToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  // After a click, the clicked item stays lit until the reader scrolls themselves. Scroll events
  // can't tell the two apart (a second click mid-scroll ends the first one's scroll), input can.
  const held = useRef(false);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    // The current section is the last one that has started above a line a third of the way down
    let frame = 0;
    const update = () => {
      frame = 0;
      if (held.current) return;
      const line = window.innerHeight / 3;
      const current = sections.findLast((el) => el.getBoundingClientRect().top <= line) ?? sections[0];
      if (current) setActive(current.id);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    const release = () => {
      held.current = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) release();
    };
    // Dragging the scrollbar: the press lands on the root element itself
    const onPointer = (e: PointerEvent) => {
      if (e.target === document.documentElement) release();
    };

    onScroll();
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    window.addEventListener('scroll', onScroll, options);
    window.addEventListener('resize', onScroll, options);
    window.addEventListener('wheel', release, options);
    window.addEventListener('touchmove', release, options);
    window.addEventListener('keydown', onKey, options);
    window.addEventListener('pointerdown', onPointer, options);
    return () => {
      listeners.abort();
      cancelAnimationFrame(frame);
    };
  }, [items]);

  const glideTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    held.current = true;
    setActive(id);
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav className="cs-toc" aria-label="On this page">
      <SideDot index={items.findIndex((item) => item.id === active)} />
      <ol className="cs-toc-list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
              onClick={(e) => glideTo(e, item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
