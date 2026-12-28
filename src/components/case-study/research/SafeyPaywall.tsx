'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';

/** The part of the paywall each decision points at, in % of the screen, and how far the camera moves down to it. */
type Decision = { title: string; body: string; spot: { x: number; y: number; w: number; h: number; r: number }; camera: number };

const DECISIONS: Decision[] = [
  {
    title: 'A simple comparison',
    body: 'You can see what AI+ adds while you’re deciding. CHAI does this too.',
    spot: { x: 4, y: 27, w: 90, h: 43.7, r: 20 },
    camera: 5,
  },
  {
    title: 'Monthly or yearly',
    body: 'HiWaifu has four plans and makes the least per download, $0.40, so I kept it to two.',
    spot: { x: 4.6, y: 72.4, w: 90.2, h: 10.6, r: 18 },
    camera: 30,
  },
  {
    title: 'A discount on yearly',
    body: 'The yearly plan saves 33%. People who don’t want to commit that long can still pay monthly.',
    spot: { x: 49.8, y: 72.9, w: 44.4, h: 9.6, r: 16 },
    camera: 30,
  },
  {
    title: 'A free trial',
    body: 'It only comes with the yearly plan. If people like Safey after three days, I expect them to stay.',
    spot: { x: 4.6, y: 84.7, w: 90.2, h: 7, r: 24 },
    camera: 30,
  },
];

const STEP_MS = 3600;

/** The paywall with a light that moves from decision to decision. Picking one by hand stops the tour. */
export function SafeyPaywall() {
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
    const timer = setTimeout(() => setActive((i) => (i + 1) % DECISIONS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [touring, active]);

  const { spot, camera } = DECISIONS[active];

  return (
    <div ref={ref} className="sfp" data-touring={touring ? '' : undefined}>
      <div className="sfp-stage">
        <div className="sfp-phone" style={{ '--camera': `${-camera}%` } as CSSProperties}>
          <Image
            src="/images/Safey/03.png"
            alt="Safey AI+ paywall: a Free versus AI+ feature table, monthly and yearly plans, and a 3-day free trial button"
            width={1560}
            height={3376}
            sizes="320px"
          />
          <span
            className="sfp-spot"
            aria-hidden="true"
            style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.w}%`, height: `${spot.h}%`, borderRadius: spot.r }}
          />
        </div>
      </div>
      <ol className="sfp-list">
        {DECISIONS.map((d, i) => (
          <li key={d.title}>
            <button
              type="button"
              className="sfp-item"
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setHeld(true);
              }}
            >
              <span className="sfp-title">{d.title}</span>
              <span className="sfp-body">{d.body}</span>
              <span className="sfp-progress" aria-hidden="true" style={{ animationDuration: `${STEP_MS}ms` }} />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
