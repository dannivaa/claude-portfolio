import { CsFigure } from '@/components/case-study/CaseStudy';
import { CsTour, type TourStep } from '@/components/case-study/CsTour';

/** Two stories from the interviews: what went wrong, and where it ended. */
const LOST = [
  { story: 'One customer had a problem with an order and complained through Glovo.', end: 'Nobody replied.' },
  { story: 'Another was promised a bonus item that never arrived.', end: 'The app had no way to ask about it.' },
];

export function GudFoodLostFeedback() {
  return (
    <CsFigure tag="What happened when something went wrong" tone="context">
      <ul className="gf-lost">
        {LOST.map((l) => (
          <li key={l.story}>
            <p>{l.story}</p>
            <span>{l.end}</span>
          </li>
        ))}
      </ul>
    </CsFigure>
  );
}

/** Notes from the affinity map, translated from Ukrainian, grouped the way the original board was. */
const CLUSTERS = [
  {
    tone: 'value',
    icon: '💚',
    label: 'What they value',
    notes: [
      'Speed. People are glad to see you, and it’s affordable and right next to home.',
      'Halya Baluvana is always nearby. If I’m wondering what to cook, I just pop in.',
      'It really does cut cooking time. Those fish cutlets used to be a whole process.',
    ],
  },
  {
    tone: 'pain',
    icon: '🚩',
    label: 'Pain points',
    notes: [
      'No free time, and no energy to cook.',
      'Delivery that arrives the day after tomorrow is too long to wait.',
      'You have to order a thousand hryvnias’ worth for delivery to pay off.',
    ],
  },
  {
    tone: 'habit',
    icon: '👀',
    label: 'Habits',
    notes: ['It depends on the season. In summer I eat less, more salads.', 'I browse there once or twice a month to see what’s new.'],
  },
  {
    tone: 'fear',
    icon: '😰',
    label: 'Fears',
    notes: ['With the blackouts you can’t stock up in advance.', 'I’m not sure a pizza I bake at home will turn out like the café’s.'],
  },
  {
    tone: 'idea',
    icon: '✏️',
    label: 'Ideas',
    notes: [
      'Promo codes and perks are what keep me spending there.',
      'Positioning matters. The dishes have to feel interesting.',
      'Show the products offline so I can check the quality first.',
    ],
  },
] as const;

export function GudFoodAffinity() {
  return (
    <CsFigure
      tag="Notes from the interviews"
      tone="context"
      caption={
        <>
          &ldquo;Delivery isn&rsquo;t 70 hryvnias, it&rsquo;s 100 to 150 because of the dry ice, and I&rsquo;m only
          buying cutlets for 200. It&rsquo;s out of proportion.&rdquo; One of the people I interviewed.
        </>
      }
    >
      <div className="gf-board">
        {CLUSTERS.map((c) => (
          <section key={c.label} className={`gf-cluster gf-cluster--${c.tone}`} aria-label={c.label}>
            <p className="gf-cluster-label">
              <span aria-hidden="true">{c.icon}</span>
              {c.label}
            </p>
            <ul>
              {c.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </CsFigure>
  );
}

const BINS = [
  {
    label: 'Design',
    key: true,
    items: [
      { name: 'Shops nearby are easier', note: 'Halya Baluvana has no delivery fee and no wait' },
      { name: 'People doubt the taste', note: 'Will a reheated dish match the restaurant’s?' },
    ],
  },
  {
    label: 'The business',
    items: [
      { name: 'Delivery costs too much', note: '100 to 150₴ on a 200₴ item' },
      { name: 'There’s less to choose from', note: 'Fewer marketplace items, and some don’t ship outside Kyiv' },
    ],
  },
];

export function GudFoodBarriers() {
  return (
    <CsFigure tag="The four barriers, by who can fix them">
      <div className="gf-bins">
        {BINS.map((bin) => (
          <div key={bin.label} className={bin.key ? 'gf-bin is-key' : 'gf-bin'}>
            <p className="gf-bin-label">
              {bin.label}
              <span>{bin.items.length}</span>
            </p>
            {bin.items.map((b) => (
              <div key={b.name} className="gf-bin-card">
                <p>{b.name}</p>
                <span>{b.note}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </CsFigure>
  );
}

const FEEDBACK_STEPS: TourStep[] = [
  {
    title: 'Stars first',
    body: 'The question comes up after the order, and a star rating is all it needs.',
    spot: { x: 10, y: 47.2, w: 80, h: 7.4, r: 18 },
    screen: 0,
    camera: 22,
  },
  {
    title: 'Tags for the details',
    body: 'People can say what they liked without typing. The text field is optional.',
    spot: { x: 4, y: 60.6, w: 92, h: 19.4, r: 20 },
    screen: 0,
    camera: 22,
  },
  {
    title: 'A rating on every dish',
    body: 'People weren’t sure the food would taste right at home. Now they can see what others thought before they buy.',
    spot: { x: 4, y: 49.6, w: 90, h: 4.4, r: 12 },
    screen: 1,
    camera: 16,
  },
  {
    title: 'A rating for each restaurant',
    body: 'It comes from the ratings of its dishes, so weak dishes pull it down.',
    spot: { x: 3, y: 29.2, w: 69.4, h: 24.8, r: 18 },
    screen: 2,
    camera: 5,
  },
];

const shot = (n: number, alt: string) => ({ src: `/images/GudFood/0${n}.png`, alt, width: 1179, height: 2556 });

export function GudFoodFeedback() {
  return (
    <CsTour
      steps={FEEDBACK_STEPS}
      screens={[
        shot(3, 'Rating sheet after an order: “How was your order?” with stars and tags'),
        shot(4, 'Dish page for a chicken salad with its rating, weight, ingredients and recipe'),
        shot(7, 'Marketplace with a rating on every restaurant card'),
      ]}
    />
  );
}
