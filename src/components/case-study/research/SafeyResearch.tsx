import type { CSSProperties } from 'react';
import Image from 'next/image';
import { CsFigure } from '@/components/case-study/CaseStudy';
import { CsTour, type TourStep } from '@/components/case-study/CsTour';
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
      tone="context"
      caption="The top-earning and most downloaded AI companion apps I compared."
    >
      <InView className="sf-rpd">
        <div className="sf-rpd-hero">
          <p className="sf-rpd-label">Highest of the six</p>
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
    when: 'Only if you look for it',
    apps: [
      { app: 'Character AI', push: 'Yearly discount' },
      { app: 'HiWaifu', push: '4 plans, trial on the low tier' },
      { app: 'PolyBuzz', push: 'Offer when you try to close' },
    ],
  },
];

export function SafeyPaywallMatrix() {
  return (
    <CsFigure tag="When each app asks you to pay" tone="context">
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

export function SafeyIdentity() {
  return (
    <InView className="sf-look">
      <div className="sf-look-art">
        <Image src="/images/Safey/02.png" alt="Safey’s line drawing of two people hugging" width={1560} height={3376} sizes="(max-width: 768px) 100vw, 560px" />
      </div>
      <div className="sf-look-screens">
        <Image src="/images/Safey/02.png" alt="Safey onboarding: “Find someone you can get close with”" width={1560} height={3376} sizes="280px" />
        <Image src="/images/Safey/01.png" alt="Safey home: a companion card with Romance, Sport and Vampire filters" width={1560} height={3376} sizes="280px" />
      </div>
    </InView>
  );
}

const PAYWALL_STEPS: TourStep[] = [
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

export function SafeyPaywall() {
  return (
    <CsTour
      steps={PAYWALL_STEPS}
      screens={[{ src: '/images/Safey/03.png', alt: "Safey AI+ paywall: a Free versus AI+ feature table, monthly and yearly plans, and a 3-day free trial button", width: 1560, height: 3376 }]}
    />
  );
}
