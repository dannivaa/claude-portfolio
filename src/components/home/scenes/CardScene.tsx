'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Frame for a coded case study loop. Scales the 16:9 artboard to cover its frame, trimming the
 * sides equally when the frame is taller, and plays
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
  bleed = 0,
  children,
}: {
  label: string;
  /** The artboard the scene was authored on. */
  width?: number;
  height?: number;
  /** Artboard px the scene can also show above and below itself, so a tall frame trims less off the sides. */
  bleed?: number;
  stage: [edge: string, center: string];
  /** The scene's @keyframes, from its timeline. */
  css: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<{ s: number; x: number; y: number } | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      const s = Math.max(w / width, h / (height + 2 * bleed));
      setScale({ s, x: (w - width * s) / 2, y: (h - height * s) / 2 });
    });
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.2 });
    ro.observe(el);
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [width, height, bleed]);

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
        style={{ width, height, overflow: bleed ? 'visible' : undefined, transform: scale ? `translate(${scale.x}px, ${scale.y}px) scale(${scale.s})` : 'scale(0)', opacity: scale === null ? 0 : 1 }}
      >
        {children}
      </div>
    </div>
  );
}
