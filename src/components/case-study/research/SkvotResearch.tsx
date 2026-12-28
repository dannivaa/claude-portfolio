import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CsFigure } from '@/components/case-study/CaseStudy';
import { CsTour, type TourStep } from '@/components/case-study/CsTour';
import { InView } from '@/components/case-study/InView';

const MOODBOARD = Array.from({ length: 12 }, (_, i) => `/images/Skvot/moodboard/${String(i + 1).padStart(2, '0')}.jpg`);

export function SkvotMoodboard() {
  return (
    <CsFigure tag="Moodboard" tone="context">
      <div className="sk-mood">
        {MOODBOARD.map((src) => (
          <div key={src} className="sk-mood-tile">
            <Image src={src} alt="" width={540} height={672} sizes="(max-width: 768px) 33vw, 160px" />
          </div>
        ))}
      </div>
    </CsFigure>
  );
}

type Rating = 'good' | 'minor' | 'poor' | 'none';

const RATING_LABEL: Record<Rating, string> = {
  good: 'Solid',
  minor: 'Rough edges',
  poor: 'Hurts use',
  none: 'Missing',
};

const RATING_NOTE: Record<Rating, string> = {
  good: 'Works well',
  minor: 'Unpolished but usable',
  poor: 'Gets in the way',
  none: 'The product doesn’t have it',
};

const COMPETITORS = ['Prjctr', 'Mate Academy', 'Beetroot Academy', 'KAMA', 'Skillshare'];

const FEATURES: { name: string; ratings: Rating[] }[] = [
  { name: 'Personal cabinet', ratings: ['minor', 'good', 'none', 'none', 'good'] },
  { name: 'Navigation', ratings: ['minor', 'good', 'good', 'poor', 'minor'] },
  { name: 'Course library', ratings: ['good', 'none', 'good', 'good', 'good'] },
  { name: 'Course page', ratings: ['good', 'poor', 'minor', 'minor', 'none'] },
  { name: 'Homepage', ratings: ['good', 'good', 'poor', 'minor', 'good'] },
  { name: 'Video lectures', ratings: ['poor', 'none', 'none', 'none', 'minor'] },
];

export function SkvotCompetitors() {
  return (
    <CsFigure
      tag="UX of five learning platforms"
      tone="context"
      caption="Skvot also has articles, podcasts and brand collaborations, which I wanted the app to make more use of."
    >
      <table className="sk-matrix">
        <thead>
          <tr>
            <th scope="col">
              <span className="visually-hidden">Feature</span>
            </th>
            {COMPETITORS.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {FEATURES.map((f) => (
            <tr key={f.name}>
              <th scope="row">{f.name}</th>
              {f.ratings.map((r, i) => (
                <td key={COMPETITORS[i]} data-label={COMPETITORS[i]}>
                  <span className={`sk-cell sk-cell--${r}`}>{RATING_LABEL[r]}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="sk-legend">
        {(Object.keys(RATING_LABEL) as Rating[]).map((r) => (
          <li key={r}>
            <span className={`sk-swatch sk-cell--${r}`} aria-hidden="true" />
            <strong>{RATING_LABEL[r]}</strong> {RATING_NOTE[r]}
          </li>
        ))}
      </ul>
    </CsFigure>
  );
}

const HOME_BLOCKS = [
  { n: 1, label: 'Week roadmap', kind: 'key' },
  { n: 2, label: 'Content', kind: 'content' },
  { n: 3, label: 'Course #1', kind: 'course' },
  { n: 4, label: 'Content', kind: 'content' },
  { n: 5, label: 'Content', kind: 'content' },
  { n: 6, label: 'Course #2', kind: 'course' },
  { n: 7, label: 'Filters', kind: 'util' },
  { n: 8, label: 'End of page', kind: 'util' },
] as const;

const LEGEND = [
  { kind: 'key', label: 'What’s next this week' },
  { kind: 'course', label: 'Enrolled courses' },
  { kind: 'content', label: 'Culture: articles, podcasts, courses' },
  { kind: 'util', label: 'Utility' },
];

export function SkvotHomeStructure() {
  return (
    <CsFigure
      tag="Home screen structure"
      caption="Articles and podcasts sit between the courses, so students keep finding other things on Skvot."
    >
      <div className="sk-ia">
        <ul className="sk-ia-notes sk-ia-notes--left" aria-label="Top bar, left">
          <li>Profile</li>
          <li>Course tabs</li>
          <li>Schedule</li>
        </ul>
        <ol className="sk-ia-phone">
          <li className="sk-ia-bar" aria-hidden="true">
            <span className="sk-ia-dot" />
            <span className="sk-ia-pill" />
            <span className="sk-ia-dot" />
            <span className="sk-ia-dot" />
          </li>
          {HOME_BLOCKS.map((b) => (
            <li key={b.n} className={`sk-ia-block sk-ia-block--${b.kind}`}>
              <span className="sk-ia-n">{b.n}</span>
              {b.label}
            </li>
          ))}
        </ol>
        <ul className="sk-ia-notes" aria-label="Top bar, right">
          <li>Notifications</li>
          <li>Search</li>
          <li>Date and time</li>
        </ul>
      </div>
      <ul className="sk-legend">
        {LEGEND.map((l) => (
          <li key={l.kind}>
            <span className={`sk-swatch sk-key--${l.kind}`} aria-hidden="true" />
            {l.label}
          </li>
        ))}
      </ul>
    </CsFigure>
  );
}

export function SkvotLimits() {
  return (
    <CsFigure tag="Homework on a phone">
      <InView className="sk-limits">
        <div className="sk-limit">
          <strong>82%</strong>
          <p>of students hand in PSD, AI or Figma files, which a phone can’t handle.</p>
          <div className="sk-share" aria-hidden="true">
            <span style={{ width: '82%' }} />
          </div>
        </div>
        <div className="sk-limit">
          <strong>28 of 34</strong>
          <p>lecturers can’t open those files on their phone.</p>
          <div className="sk-dots" aria-hidden="true">
            {Array.from({ length: 34 }, (_, i) => (
              <i key={i} className={i < 28 ? 'is-on' : undefined} />
            ))}
          </div>
        </div>
      </InView>
    </CsFigure>
  );
}

const TAB_STEPS: TourStep[] = [
  {
    title: 'Home',
    body: 'This week’s lectures and deadlines are at the top, with new articles below.',
    spot: { x: 2, y: 13.6, w: 96, h: 38.6, r: 14 },
    screen: 0,
  },
  {
    title: 'Culture',
    body: 'Courses, articles, podcasts and guides used to be spread across the site. They’re in one tab now.',
    spot: { x: 3, y: 19.8, w: 94, h: 6, r: 8 },
    screen: 1,
  },
  {
    title: 'My courses',
    body: 'Each lecture has its homework, the grade and the lecturer’s feedback.',
    spot: { x: 2.4, y: 68, w: 95.2, h: 20.2, r: 10 },
    screen: 2,
    camera: 22,
  },
  {
    title: 'Chat',
    body: 'Students can message lecturers and support here, so they don’t need Telegram.',
    spot: { x: 2, y: 51.2, w: 96, h: 37.4, r: 14 },
    screen: 3,
    camera: 22,
  },
];

const shot = (n: number, alt: string) => ({ src: `/images/Skvot/0${n}.png`, alt, width: 1179, height: 2556 });

export function SkvotTabs() {
  return (
    <CsTour
      steps={TAB_STEPS}
      screens={[
        shot(2, 'Home: the week’s lectures and deadlines above the latest articles'),
        shot(3, 'Culture tab with filters for courses and articles'),
        shot(7, 'Homework for a lecture with the grade and the lecturer’s feedback'),
        shot(9, 'Conversation with a lecturer about homework'),
      ]}
    />
  );
}

/** What each part of the app should change. */
const TRACK = [
  { change: 'A native app', metric: 'Daily active users' },
  { change: 'Chat and quicker feedback', metric: 'Course completion' },
  { change: 'One Culture tab', metric: 'Content consumption' },
  { change: 'Grading on a phone', metric: 'Feedback turnaround' },
];

export function SkvotMetrics() {
  return (
    <CsFigure tag="What each change should affect">
      <ul className="sk-track">
        {TRACK.map((t) => (
          <li key={t.change}>
            {t.change}
            <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
            <strong>{t.metric}</strong>
          </li>
        ))}
      </ul>
    </CsFigure>
  );
}
