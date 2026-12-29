import type { ReactNode } from 'react';

/**
 * Settles page content in on navigation (the `page-in` animation in style.css, which plays
 * when a new page mounts). Plain CSS on purpose: the View Transitions API swallows every
 * click until its animation ends, so quick clicks between pages got lost.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
