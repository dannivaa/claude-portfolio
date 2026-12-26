'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { joinStage } from '@/components/home/scenes/stage-director';

/**
 * Frame for a coded case study loop. Scales the 16:9 artboard to the card's width and plays
 * the loop while the card has the stage (see stage-director). A card that loses the stage
 * finishes its shot and rests on the opening frame, so it never freezes halfway through a
 * move. With reduced motion the loop holds on that opening frame.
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
    let visible = false;
    let active = false;
    let resting = true;
    const update = () => {
      if (active) resting = false;
      setPlaying(visible && !resting);
    };
    const place = joinStage(el, (next) => {
      active = next;
      update();
    });
    // Every layer shares one duration, so any layer looping means the shot is back at its start
    const onLoop = () => {
      if (active) return;
      resting = true;
      update();
    };
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        place.setVisible(visible);
        update();
      },
      { threshold: 0.2 },
    );
    el.addEventListener('animationiteration', onLoop);
    ro.observe(el);
    io.observe(el);
    return () => {
      el.removeEventListener('animationiteration', onLoop);
      ro.disconnect();
      io.disconnect();
      place.leave();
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
