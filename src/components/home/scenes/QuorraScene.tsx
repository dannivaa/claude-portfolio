import { ArrowRight, Check, Lock } from 'lucide-react';
import { CardScene } from '@/components/home/scenes/CardScene';
import { DrawnCheck, Surface } from '@/components/home/scenes/parts';
import { EASE, shot, type Key, type Rect } from '@/components/home/scenes/shot';
import type { Project } from '@/lib/projects';

// Quorra: one surface all the way through. The clicked row opens into the order, its checks
// pass one by one, the order folds into the confirmation, and the green button that sends the
// payout becomes the receipt, then shrinks into the next order's Ready tag.

const T = shot('qr', 9.6);
const { layer, show, surface } = T;

const ROW: Rect = { x: 292, y: 181, w: 616, h: 92, rad: 18 };
const ORDER: Rect = { x: 180, y: 66, w: 840, h: 543, rad: 30 };
const MODAL: Rect = { x: 310, y: 54, w: 580, h: 567, rad: 30 };
const BUTTON: Rect = { x: 342, y: 517, w: 516, h: 72, rad: 16 };
const RECEIPT: Rect = { x: 330, y: 278, w: 540, h: 120, rad: 60 };
const TAG: Rect = { x: 806, y: 229, w: 78, h: 30, rad: 9 };

const OPEN = 1.08; // row to order
const CONFIRM = 3.72; // order to confirmation
const SEND = 6.17; // confirmation to receipt
const RETURN = 7.72; // receipt to the next order

/* The camera leans toward whatever is happening; the queue steps back but never leaves */
const camera = layer({ s: 1, x: 0, y: 0 }, [
  [1.1, 2.1, { s: 1.03 }, EASE.glide],
  [2.3, 3.6, { s: 1.06, x: -10, y: -14 }, EASE.glide],
  [3.75, 4.6, { s: 1.02, x: 0, y: 0 }, EASE.glide],
  [4.7, 6, { s: 1.06, y: -12 }, EASE.glide],
  [6.15, 6.9, { s: 1.1, y: 0 }, EASE.settle],
  [7.75, 8.7, { s: 1 }, EASE.glide],
]);
const light = layer({ x: 0, y: 0, s: 1 }, [
  [1, 2.6, { x: -150, y: 30 }, EASE.glide],
  [3.6, 5, { x: 90, y: -40, s: 1.1 }, EASE.glide],
  [6.1, 7, { x: 0, y: 0, s: 1.45 }],
  [7.6, 9.3, { s: 1 }, EASE.glide],
]);
const queue = layer({ o: 1, s: 1, y: 0, rx: 0 }, [
  [1.1, 1.95, { s: 0.86, y: -58, rx: 9, o: 0.5 }, EASE.settle],
  [CONFIRM, 4.5, { s: 0.78, y: -84, o: 0.34 }, EASE.settle],
  [6.2, 6.9, { o: 0.2 }],
  [7.75, 8.65, { s: 1, y: 0, rx: 0, o: 1 }, EASE.settle],
]);

const pressRow = T.press([0.95], 0.975, '600px 227px');
const pressSend = T.press([6.03], 0.955, '600px 553px');
const sheet = surface(ROW, [
  [OPEN, 1.95, ORDER, EASE.morph],
  [CONFIRM, 4.5, MODAL, EASE.morph],
  [SEND, 6.5, RECEIPT],
  [7.3, 7.31, ROW, EASE.linear],
]);
const sheetIn = layer({ o: 1 }, [[6.5, 6.56, { o: 0 }, EASE.linear], [8.2, 8.5, { o: 1 }]]);
const shadow = layer({ o: 0 }, [[OPEN, 1.8, { o: 1 }], [SEND, 6.5, { o: 0 }]]);

/* Carried from the row into the order */
const coins = layer({ x: 312, y: 209, s: 0.72, o: 1 }, [
  [OPEN, 1.95, { x: 220, y: 148, s: 1 }, EASE.morph],
  [3.68, 3.86, { o: 0 }, EASE.fade],
  [7.3, 7.31, { x: 312, y: 209, s: 0.6 }, EASE.linear],
  [8.32, 8.72, { o: 1, s: 0.72 }, EASE.pop],
]);
const usdt = layer({ x: 386, y: 194, s: 0.565, o: 1 }, [
  [OPEN, 1.95, { x: 324, y: 143, s: 1 }, EASE.morph],
  [3.68, 3.86, { o: 0 }, EASE.fade],
  [7.3, 7.31, { x: 386, y: 202, s: 0.565 }, EASE.linear],
  [8.36, 8.72, { o: 1, y: 194 }],
]);
const client = layer({ o: 1, y: 0 }, [
  [1.06, 1.2, { o: 0 }, EASE.fade],
  [7.3, 7.31, { y: 8 }, EASE.linear],
  [8.42, 8.78, { o: 1, y: 0 }],
]);
const age = layer({ o: 1 }, [[1.06, 1.2, { o: 0 }, EASE.fade], [8.5, 8.8, { o: 1 }, EASE.fade]]);
const ready = layer({ o: 1 }, [[1.06, 1.2, { o: 0 }, EASE.fade], [8.42, 8.7, { o: 1 }, EASE.fade]]);

/* The order. The band walks down the checks, each tick lands as it arrives, and the pace picks up */
const orderId = show(1.24, 3.68, 10);
const arrow = layer({ o: 0, x: -16 }, [[1.3, 1.8, { o: 1, x: 0 }], [3.68, 3.84, { o: 0 }, EASE.fade]], { reset: 4 });
const checkRows = [1.28, 1.36, 1.42, 1.46].map((t) => show(t, 3.68));
const bar = show(1.5, 3.68, 26);
const HITS = [2.32, 2.66, 2.94, 3.16];
const RESET = 7.2; // everything below is long gone by now
const band = layer({ o: 0, y: 0 }, [
  [2.05, 2.25, { o: 1 }, EASE.fade],
  [2.4, 2.64, { y: 62 }, EASE.inOut],
  [2.7, 2.92, { y: 124 }, EASE.inOut],
  [2.96, 3.14, { y: 186 }, EASE.inOut],
  [3.24, 3.45, { o: 0 }, EASE.fade],
], { reset: RESET });
const ticks = HITS.map((t) => ({
  dot: layer({ s: 0.5, o: 0 }, [[t, t + 0.5, { s: 1, o: 1 }, EASE.pop]], { reset: RESET }),
  mark: layer({ d: 1 }, [[t + 0.06, t + 0.3, { d: 0 }]], { reset: RESET }),
  segment: layer({ x: -92 }, [[t, t + 0.35, { x: 0 }]], { reset: RESET }),
}));
const count = layer({ y: 0 }, HITS.map((t, i): Key => [t, t + 0.21, { y: -34 * (i + 1) }]), { reset: RESET });
const lit = layer({ o: 0 }, [[3.2, 3.42, { o: 1 }]], { reset: RESET });
const shine = layer({ x: -140 }, [[3.26, 3.75, { x: 330 }, EASE.inOut]], { reset: RESET });
const pressReview = T.press([3.62], 0.95);

/* The payout amount is the thread: a header, then the headline, then the receipt */
const uah = layer({ x: 730, y: 143, s: 0.622, o: 0 }, [
  [1.32, 1.8, { o: 1 }],
  [CONFIRM, 4.5, { x: 418, y: 196, s: 1 }, EASE.morph],
  [SEND, 6.6, { x: 462, y: 308, s: 0.66 }, EASE.morph],
  [RETURN, 7.9, { o: 0 }, EASE.fade],
], { reset: 8 });
const uahInk = layer({ o: 1 }, [[6.24, 6.36, { o: 0 }, EASE.fade]], { reset: 8 });
const uahPaper = layer({ o: 0 }, [[6.24, 6.36, { o: 1 }, EASE.fade]], { reset: 8 });

/* The confirmation. Every typed digit also lights up in the card number above it */
const modalHead = show(3.84, 6.14, 14);
const modalAmount = show(3.86, 6.14, 0);
const modalTo = show(3.94, 6.14, 12);
const modalOtp = show(3.98, 6.14, 20);
const KEYS = [4.8, 4.99, 5.12, 5.33];
const digits = KEYS.map((t) => ({
  value: layer({ o: 0, y: -26, s: 1.15 }, [[t, t + 0.34, { o: 1, y: 0, s: 1 }, EASE.pop]], { reset: RESET }),
  box: layer({ o: 0 }, [[t, t + 0.12, { o: 1 }, EASE.fade]], { reset: RESET }),
  card: layer({ o: 0 }, [[t, t + 0.1, { o: 1 }, EASE.fade]], { reset: RESET }),
}));
const caret = layer({ x: 0, o: 0 }, [
  [4.4, 4.5, { o: 1 }, EASE.linear],
  ...KEYS.slice(0, 3).map((t, i): Key => [t, t + 0.12, { x: 92 * (i + 1) }]),
  [5.33, 5.4, { o: 0 }, EASE.linear],
], { reset: RESET });
const matches = layer({ o: 0, x: -10 }, [[5.46, 5.8, { o: 1, x: 0 }], [6.14, 6.3, { o: 0 }, EASE.fade]], { reset: RESET });

/* Button, receipt, tag */
const go = surface({ ...BUTTON, y: BUTTON.y + 22 }, [
  [4.04, 4.6, { y: BUTTON.y }],
  [SEND, 6.6, RECEIPT, EASE.morph],
  [RETURN, 8.5, TAG, EASE.settle],
], { reset: 9 });
const goIn = layer({ o: 0 }, [[4.04, 4.6, { o: 1 }], [8.5, 8.75, { o: 0 }, EASE.fade]]);
const goLabel = layer({ o: 0 }, [[4.12, 4.5, { o: 1 }, EASE.fade], [6.13, 6.25, { o: 0 }, EASE.fade]]);
const done = layer({ s: 0.6, o: 0 }, [[6.4, 6.9, { s: 1, o: 1 }, EASE.pop], [RETURN, 7.86, { o: 0 }, EASE.fade]], { reset: 8 });
const doneMark = layer({ d: 1 }, [[6.6, 6.95, { d: 0 }]], { reset: 8 });
const sent = layer({ o: 0, x: -14 }, [[6.55, 7, { o: 1, x: 0 }], [RETURN, 7.86, { o: 0 }, EASE.fade]], { reset: 8 });
const waves = [0, 1].map((i) =>
  layer({ s: 0.9, o: 0 }, [
    [6.42 + i * 0.13, 6.46 + i * 0.13, { o: 0.55 - i * 0.2 }, EASE.linear],
    [6.46 + i * 0.13, 7.5 + i * 0.13, { s: 1.75 + i * 0.35, o: 0 }],
  ], { reset: 8 }),
);

/* The pointer's x and y ease differently, so it travels in arcs */
const TRIPS: [number, number, number, number][] = [
  [0.1, 0.86, 600, 232],
  [2.75, 3.55, 905, 556],
  [3.95, 4.6, 960, 430],
  [5.45, 6, 640, 560],
  [6.95, 7.75, 1010, 760],
];
const pointerX = layer({ x: 1010 }, TRIPS.map(([a, b, x]): Key => [a, b, { x }, EASE.glide]));
const pointerY = layer({ y: 760 }, TRIPS.map(([a, b, , y]): Key => [a, b, { y }, 'cubic-bezier(0.2, 0.6, 0.2, 1)']));
const click = T.press([0.95, 3.62, 6.03], 0.82, '0 0');
const RIPPLES = [
  { at: T.ripple(0.98), left: 560, top: 192 },
  { at: T.ripple(3.65), left: 865, top: 516 },
  { at: T.ripple(6.06), left: 600, top: 520 },
];

const QUEUE = [
  { coin: 'btc', amount: '0.0510 BTC', client: 'Taras Melnyk', age: '4m', state: 'Flagged' },
  { coin: 'usdt', amount: '880.00 USDT', client: 'Andrii Savchuk', age: '9m', state: 'New', late: true },
  { coin: 'eth', amount: '1.2000 ETH', client: 'Sofiia Lysenko', age: '11m', state: 'New', late: true },
];
const CHECKS = [
  ['Incoming transfer', '20 / 20 confirmations'],
  ['KYC', 'Verified · Tier 2'],
  ['AML screening', 'Clear'],
  ['Recipient name', 'Matches card holder'],
];
const LAST4 = ['4', '4', '1', '7'];

function Coins({ from }: { from: string }) {
  return (
    <>
      <span className={`qs-coin qs-coin--${from}`}>{from[0].toUpperCase()}</span>
      <span className="qs-coin qs-coin--uah">₴</span>
    </>
  );
}

export function QuorraScene({ project, label }: { project: Project; label: string }) {
  return (
    <CardScene label={label} stage={project.stage} css={T.css()} className="qs">
      <div className="shot-light qs-light" style={light} />
      <div className="shot-fill qs-camera" style={camera}>
        <div className="qs-queue" style={queue}>
          <div className="qs-tabs">
            <span className="is-on">
              Mine <i>6</i>
            </span>
            <span>
              All <i>14</i>
            </span>
            <span>
              Flagged <i>2</i>
            </span>
          </div>
          {QUEUE.map((q, i) => (
            <div key={q.amount} className="qs-row" style={{ top: 160 + i * 92 }}>
              <span className="qs-row-coins">
                <Coins from={q.coin} />
              </span>
              <b>{q.amount}</b>
              <small>{q.client}</small>
              <span className={`qs-age${q.late ? ' is-late' : ''}`}>{q.age}</span>
              <span className={`qs-state${q.state === 'Flagged' ? ' is-flagged' : ''}`}>{q.state}</span>
            </div>
          ))}
        </div>

        <div className="shot-fill" style={pressRow}>
          <div className="shot-fill" style={pressSend}>
            <Surface className="qs-surface" parts={sheet} style={sheetIn} shadeStyle={shadow} />
            <span className="shot-at qs-client" style={client}>
              Olena Kovalenko
            </span>
            <span className="shot-at qs-first-age" style={age}>
              2m
            </span>
            <span className="qs-ready" style={ready}>
              Ready
            </span>

            <span className="shot-at qs-order-id" style={orderId}>
              Order 48213 · rate 41.45 · to Visa •••• 4417
            </span>
            <span className="shot-at qs-coins" style={coins}>
              <Coins from="usdt" />
            </span>
            <span className="shot-at qs-usdt" style={usdt}>
              2,400.00 USDT
            </span>
            <span className="shot-at qs-arrow" style={arrow}>
              <ArrowRight size={36} />
            </span>
            <div className="qs-band" style={band} />
            {CHECKS.map(([name, detail], i) => (
              <div key={name} className="qs-check" style={{ ...checkRows[i], top: 234 + i * 62 }}>
                <span className="qs-ring" />
                <DrawnCheck className="qs-dot" style={ticks[i].dot} markStyle={ticks[i].mark} />
                {name}
                <small>{detail}</small>
              </div>
            ))}
            <div className="qs-bar" style={bar}>
              <div className="qs-count">
                <div style={count}>
                  {[0, 1, 2, 3, 4].map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </div>
              </div>
              <span className="qs-count-of">/ 4 passed</span>
              <div className="qs-segments">
                {ticks.map((t, i) => (
                  <span key={i}>
                    <i style={t.segment} />
                  </span>
                ))}
              </div>
              <div className="qs-review" style={pressReview}>
                <span>Review and send</span>
                <div className="qs-review-lit" style={lit}>
                  <span>Review and send</span>
                  <div className="qs-review-shine" style={shine} />
                </div>
              </div>
            </div>

            <div className="qs-modal-head" style={modalHead}>
              <span className="qs-lock">
                <Lock size={26} />
              </span>
              <b>Confirm payout</b>
              <small>A sent payout can&rsquo;t be recalled.</small>
            </div>
            <div className="qs-modal-amount" style={modalAmount}>
              You&rsquo;re sending
            </div>
            <div className="qs-modal-to" style={modalTo}>
              Olena Kovalenko · Visa ••••{' '}
              {LAST4.map((d, i) => (
                <span key={i} className="qs-card-digit">
                  {d}
                  <i style={digits[i].card}>{d}</i>
                </span>
              ))}
            </div>
            <div className="qs-otp" style={modalOtp}>
              <p>Type the last 4 digits of the card</p>
              {LAST4.map((d, i) => (
                <div key={i} className="qs-box" style={{ left: i * 92 }}>
                  <i style={digits[i].box} />
                  <b style={digits[i].value}>{d}</b>
                </div>
              ))}
              <span className="qs-caret" style={caret} />
            </div>
            <span className="qs-matches" style={matches}>
              <Check size={20} strokeWidth={2.5} /> Matches
            </span>

            {waves.map((style, i) => (
              <div key={i} className="qs-wave" style={style} />
            ))}
            <Surface className="qs-go" parts={go} style={goIn} />
            <span className="qs-go-label" style={goLabel}>
              Send payout
            </span>
            <span className="shot-at qs-uah" style={uah}>
              <span style={uahInk}>₴99,480.00</span>
              <span className="qs-uah-paper" style={uahPaper}>
                ₴99,480.00
              </span>
            </span>
            <DrawnCheck className="qs-done" style={done} markStyle={doneMark} />
            <span className="shot-at qs-sent" style={sent}>
              sent
            </span>
          </div>
        </div>

        {RIPPLES.map((r, i) => (
          <div key={i} className="shot-ripple" style={{ ...r.at, left: r.left, top: r.top }} />
        ))}
        <div className="shot-at" style={pointerX}>
          <div className="shot-at" style={pointerY}>
            <svg className="shot-at" style={click} width="46" height="46" viewBox="0 0 24 24">
              <path d="M4 2.5l15.5 8.2-6.8 1.9-3.4 6.4z" fill="#14203a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </CardScene>
  );
}
