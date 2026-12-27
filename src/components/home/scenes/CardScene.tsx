'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Frame for a coded case study loop. Scales the 16:9 artboard to the card's width and plays
 * the loop whenever the card is on screen. With reduced motion the loop holds on its opening
 * frame.
 */
export function CardScene({
  label,
  stage,
  css,
  className,
  width = 1200,
  height = 675,
  children,
}: {
  label: string;
  /** The artboard the scene was authored on. */
  width?: number;
  height?: number;
  stage: [edge: string, center: string];
  /** The scene's @keyframes, from its timeline. */
  css: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.2 });
    ro.observe(el);
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [width]);

  return (
    <div
      ref={ref}
      className="work-stage"
      role="img"
      aria-label={label}
      style={{ '--stage-edge': stage[0], '--stage-center': stage[1] } as CSSProperties}
    >
      <style>{css}</style>
      <div
        className={`card-scene${className ? ` ${className}` : ''}`}
        aria-hidden="true"
        data-paused={playing ? undefined : ''}
        style={{ width, height, transform: `scale(${scale ?? 0})`, opacity: scale === null ? 0 : 1 }}
      >
        {children}
      </div>
    </div>
  );
}
