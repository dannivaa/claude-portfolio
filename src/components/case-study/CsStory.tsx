import type { ReactNode } from 'react';
import { CsFigure } from '@/components/case-study/CaseStudy';
import { InView } from '@/components/case-study/InView';

/* Small figures the case studies share. */

/** How many grey blocks each sketch is made of; case-story.css lays them out. */
const WIRES = { catalogue: 6, chat: 6, paywall: 7, video: 5, feedback: 6, table: 60, order: 8 } as const;

type Sketch = { kind: keyof typeof WIRES; label: string };

/** Grey sketches of screens that aren't ours to show, or that no longer exist. */
export function CsSketches({ tag, caption, items }: { tag: string; caption?: string; items: Sketch[] }) {
  return (
    <CsFigure tag={tag} caption={caption} tone="context">
      <InView className="cs-sketch">
        <ol data-count={items.length}>
          {items.map((s, i) => (
            <li key={s.label} style={{ transitionDelay: `${i * 110}ms` }}>
              <div className={`cs-wire cs-wire--${s.kind}`} aria-hidden="true">
                {Array.from({ length: WIRES[s.kind] }, (_, n) => (
                  <i key={n} />
                ))}
              </div>
              <p>{s.label}</p>
            </li>
          ))}
        </ol>
      </InView>
    </CsFigure>
  );
}

type Bar = { name: string; note: string; value: number; label: string; lead?: boolean };

/** Horizontal bars, drawn against the longest one unless `max` says otherwise. */
export function CsBars({ tag, caption, bars, max = Math.max(...bars.map((b) => b.value)) }: { tag: string; caption?: ReactNode; bars: Bar[]; max?: number }) {
  return (
    <CsFigure tag={tag} caption={caption}>
      <InView className="cs-bench">
        <ul>
          {bars.map((b) => (
            <li key={b.name} className={b.lead ? 'is-lead' : undefined}>
              <p>
                {b.name} <span>{b.note}</span>
              </p>
              <span className="cs-bench-track" aria-hidden="true">
                <span style={{ width: `${(b.value / max) * 100}%` }} />
              </span>
              <strong>{b.label}</strong>
            </li>
          ))}
        </ul>
      </InView>
    </CsFigure>
  );
}

/** Numbered steps in a row, each with an optional metric under it. */
export function CsJourney({ tag, caption, steps, exit }: { tag: string; caption?: ReactNode; steps: { label: string; metric?: string }[]; exit?: ReactNode }) {
  return (
    <CsFigure tag={tag} caption={caption}>
      <div className="sf-journey">
        <ol className="sf-journey-steps">
          {steps.map((s, i) => (
            <li key={s.label}>
              <span className="sf-journey-dot">{i + 1}</span>
              <span className="sf-journey-step">{s.label}</span>
              {s.metric && <span className="sf-journey-metric">{s.metric}</span>}
            </li>
          ))}
        </ol>
        {exit && (
          <p className="sf-journey-exit">
            <span aria-hidden="true">↳</span> {exit}
          </p>
        )}
      </div>
    </CsFigure>
  );
}
