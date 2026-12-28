'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import type { Screen } from '@/components/case-study/CaseStudy';

/** One design decision: the text, and the part of the screen it points at in % of that screen. */
export type TourStep = {
  title: string;
  body: string;
  spot: { x: number; y: number; w: number; h: number; r: number };
  /** Which of the phone screens it is on. */
  screen?: number;
  /** How far the camera moves down the phone, in % of its height. */
  camera?: number;
};

const STEP_MS = 3600;

/**
 * Screens with a light that moves from decision to decision. Picking one by hand stops the tour.
 * Give it phone `screens`, or a wide desktop screen as `children`.
 */
export function CsTour({ steps, screens = [], children }: { steps: TourStep[]; screens?: Screen[]; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const touring = visible && !held;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!touring) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [touring, active, steps.length]);

  const { spot, camera = 5, screen = 0 } = steps[active];
  const light = (
    <span
      className="cs-tour-spot"
      aria-hidden="true"
      style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.w}%`, height: `${spot.h}%`, borderRadius: spot.r }}
    />
  );

  return (
    <div ref={ref} className={children ? 'cs-tour cs-tour--wide' : 'cs-tour'} data-touring={touring ? '' : undefined}>
      <div className="cs-tour-stage">
        {children ? (
          <div className="cs-tour-desktop" style={{ '--spot-x': `${spot.x + spot.w / 2}%` } as CSSProperties}>
            {children}
            {light}
          </div>
        ) : (
          <div className="cs-tour-phone" style={{ '--camera': `${-camera}%` } as CSSProperties}>
            {screens.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes="320px"
                aria-hidden={i !== screen}
                className={i === screen ? 'is-on' : undefined}
              />
            ))}
            {light}
          </div>
        )}
      </div>
      <ol className="cs-tour-list">
        {steps.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              className="cs-tour-item"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setHeld(true);
              }}
            >
              <span className="cs-tour-title">{s.title}</span>
              <span className="cs-tour-body">{s.body}</span>
              <span className="cs-tour-progress" aria-hidden="true" style={{ animationDuration: `${STEP_MS}ms` }} />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
