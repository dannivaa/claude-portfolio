import type { CSSProperties } from 'react';
import Image from 'next/image';
import { CsFigure } from '@/components/case-study/CaseStudy';
import { InView } from '@/components/case-study/InView';

/** Downloads and revenue for the last month, from Danylo's competitor teardown. */
const COMPETITORS = [
  { name: 'CHAI', downloads: '300k', revenue: '$2M', rpd: 2_000_000 / 300_000 },
  { name: 'Replika', downloads: '50k', revenue: '$200k', rpd: 200_000 / 50_000 },
  { name: 'Grok', downloads: '5M', revenue: '$17M', rpd: 17_000_000 / 5_000_000 },
  { name: 'Character AI', downloads: '400k', revenue: '$900k', rpd: 900_000 / 400_000 },
  { name: 'PolyBuzz', downloads: '500k', revenue: '$1M', rpd: 1_000_000 / 500_000 },
  { name: 'HiWaifu', downloads: '50k', revenue: '$20k', rpd: 20_000 / 50_000 },
].sort((a, b) => b.rpd - a.rpd);

const LEAD = COMPETITORS[0];
const LAST = COMPETITORS[COMPETITORS.length - 1];

/** Monetization efficiency, not raw revenue: Grok earns most but turns each download into less than CHAI. */
export function SafeyRevenueChart() {
  return (
    <CsFigure
      tag="Revenue per download, last month"
      caption="Six AI companion apps, picked as the category’s top earners and most downloaded."
    >
      <InView className="sf-rpd">
        <div className="sf-rpd-hero">
          <p className="sf-rpd-label">The reference</p>
          <p className="sf-rpd-number">${LEAD.rpd.toFixed(2)}</p>
          <p className="sf-rpd-note">
            per download at {LEAD.name}, {Math.round(LEAD.rpd / LAST.rpd)}× {LAST.name}.
          </p>
        </div>
        <ol className="sf-cols" aria-label="Revenue per download by app">
          {COMPETITORS.map((c, i) => (
            <li key={c.name} className={i === 0 ? 'is-lead' : undefined}>
              <span className="sf-col-value">${c.rpd.toFixed(2)}</span>
              <span className="sf-col-bar" style={{ '--share': `${(c.rpd / LEAD.rpd) * 100}%`, transitionDelay: `${i * 70}ms` } as CSSProperties} aria-hidden="true" />
              <span className="sf-col-name">{c.name}</span>
              <span className="sf-col-sub">
                {c.downloads} · {c.revenue}
              </span>
            </li>
          ))}
        </ol>
      </InView>
    </CsFigure>
  );
}

/** Where in the journey each competitor first shows its paywall, and the one lever it pulls to sell the upgrade. */
const MOMENTS = [
  {
    when: 'Right after sign-up',
    apps: [
      { app: 'CHAI', push: '3-day trial, yearly only', lead: true },
      { app: 'Grok', push: 'Trial on monthly' },
    ],
  },
  {
    when: 'Between setup and unlock',
    apps: [{ app: 'Replika', push: 'Yearly only, no trial' }],
  },
  {
    when: 'Only when you go looking',
    apps: [
      { app: 'Character AI', push: 'Yearly discount' },
      { app: 'HiWaifu', push: '4 plans, trial on the low tier' },
      { app: 'PolyBuzz', push: 'Offer when you try to close' },
    ],
  },
];

export function SafeyPaywallMatrix() {
  return (
    <CsFigure tag="When each app asks you to pay">
      <ol className="sf-moments">
        {MOMENTS.map((m, i) => (
          <li key={m.when} className="sf-moment">
            <p className="sf-moment-when">
              <span>{i + 1}</span>
              {m.when}
            </p>
            <ul>
              {m.apps.map((a) => (
                <li key={a.app} className={'lead' in a && a.lead ? 'sf-app is-lead' : 'sf-app'}>
                  <p className="sf-app-name">{a.app}</p>
                  <p className="sf-app-push">{a.push}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </CsFigure>
  );
}

const USUAL = [
  { key: 'catalogue', label: 'A catalogue of companions' },
  { key: 'chat', label: 'Text chats and calls' },
  { key: 'paywall', label: 'A paywall for the rest' },
] as const;

/** The shape every app in the teardown shares, drawn in grey so it reads as the category and not as Safey. */
export function SafeyUsualApp() {
  return (
    <CsFigure tag="The usual companion app" caption="A sketch of the pattern, drawn from my teardown of six apps.">
      <InView className="sf-usual">
        <ol>
          {USUAL.map((s, i) => (
            <li key={s.key} style={{ transitionDelay: `${i * 110}ms` }}>
              <div className={`sf-wire sf-wire--${s.key}`} aria-hidden="true">
                {s.key === 'catalogue' && Array.from({ length: 6 }, (_, n) => <i key={n} />)}
                {s.key === 'chat' && Array.from({ length: 6 }, (_, n) => <i key={n} />)}
                {s.key === 'paywall' && Array.from({ length: 7 }, (_, n) => <i key={n} />)}
              </div>
              <p>{s.label}</p>
            </li>
          ))}
        </ol>
      </InView>
    </CsFigure>
  );
}

/** Colours read from the app's own screens: the button orange and the sky behind every screen. */
const PALETTE = [
  { name: 'Warm', hex: '#e88641' },
  { name: 'Cold', hex: '#7bcbe3' },
];

export function SafeyIdentity() {
  return (
    <InView className="sf-look">
      <div className="sf-look-art">
        <Image src="/images/Safey/02.png" alt="Safey’s line drawing of two people hugging" width={1560} height={3376} sizes="(max-width: 768px) 100vw, 560px" />
      </div>
      <div className="sf-look-colors">
        {PALETTE.map((c) => (
          <p key={c.hex} style={{ background: c.hex }}>
            {c.name}
            <span>{c.hex}</span>
          </p>
        ))}
      </div>
      <div className="sf-look-screens">
        <Image src="/images/Safey/02.png" alt="Safey onboarding: “Find someone you can get close with”" width={1560} height={3376} sizes="280px" />
        <Image src="/images/Safey/01.png" alt="Safey home: a companion card with Romance, Sport and Vampire filters" width={1560} height={3376} sizes="280px" />
      </div>
    </InView>
  );
}

/** Median download-to-paid conversion by day 35, RevenueCat State of Subscription Apps 2026. */
const BENCHMARKS = [
  { name: 'Freemium apps', note: 'Safey’s bar', value: 2.1, lead: true },
  { name: 'Hard paywalls', note: 'No free tier', value: 10.7, lead: false },
];

export function SafeyBenchmark() {
  const max = Math.max(...BENCHMARKS.map((b) => b.value));
  return (
    <CsFigure tag="Downloads that turn into paying users by day 35">
      <InView className="sf-bench">
        <ul>
          {BENCHMARKS.map((b) => (
            <li key={b.name} className={b.lead ? 'is-lead' : undefined}>
              <p>
                {b.name} <span>{b.note}</span>
              </p>
              <span className="sf-bench-track" aria-hidden="true">
                <span style={{ width: `${(b.value / max) * 100}%` }} />
              </span>
              <strong>{b.value}%</strong>
            </li>
          ))}
        </ul>
      </InView>
    </CsFigure>
  );
}

const JOURNEY = ['Sees the paywall', 'Starts the 3-day trial', 'Pays for the year', 'Stays subscribed'];
const METRICS = ['Trial start rate', 'Trial → paid, yearly', 'Refund rate'];

export function SafeyMetrics() {
  return (
    <CsFigure
      tag="What I’d measure at each step"
      caption="AI apps churn about 30% faster in the same report, so a sale only counts if the subscriber stays. Refunds catch anyone who forgot to cancel the trial."
    >
      <div className="sf-journey">
        <ol className="sf-journey-steps">
          {JOURNEY.map((step, i) => (
            <li key={step}>
              <span className="sf-journey-dot">{i + 1}</span>
              <span className="sf-journey-step">{step}</span>
              {i < METRICS.length && <span className="sf-journey-metric">{METRICS[i]}</span>}
            </li>
          ))}
        </ol>
        <p className="sf-journey-exit">
          <span aria-hidden="true">↳</span> Leaves at the paywall: <strong>paywall drop-off</strong>
        </p>
      </div>
    </CsFigure>
  );
}
