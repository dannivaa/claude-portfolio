/* eslint-disable @next/next/no-img-element -- decorative scene assets */
import { Check, RotateCw, Truck } from 'lucide-react';
import { CardScene } from '@/components/home/scenes/CardScene';
import { EASE, shot, type Key, type Rect } from '@/components/home/scenes/shot';
import type { Project } from '@/lib/projects';

// GudFood: the case study is about a loop, so the animation is one. The orange truck delivers
// the order and swells into the Done button, a finger swipes five stars, the rating folds back
// into the order as Order again, and that button shrinks into the truck of the next delivery.

const T = shot('gf', 10.4);
const { layer, show } = T;

const CARD: Rect = { x: 230, y: 150, w: 740, h: 375, rad: 36 };
const SHEET: Rect = { x: 290, y: 36, w: 620, h: 603, rad: 40 };
const DONE: Rect = { x: 330, y: 526, w: 540, h: 82, rad: 24 };
const AGAIN: Rect = { x: 266, y: 414, w: 668, h: 76, rad: 22 };
const STEP = 580 / 3;
const truckAt = (i: number): Rect => ({ x: 280 + STEP * i, y: 300, w: 60, h: 60, rad: 30 });

const UNFOLD = 3.05; // order to rating sheet
const FOLD = 6.78; // rating sheet back to the order
const AGAIN_TAP = 8.4;
const RESTART = 8.85; // Order again to the next delivery
const HIDDEN = 8.9;

const DRIVES = [
  [0.45, 1],
  [1.15, 1.7],
  [1.9, 2.55],
];

const camera = layer({ s: 1, y: 0 }, [
  [0.4, 2.6, { s: 1.05 }, EASE.glide],
  [UNFOLD, 3.9, { s: 1 }, EASE.settle],
  [4, 5, { s: 1.04 }, EASE.glide],
  [FOLD, 7.6, { s: 1.08 }, EASE.settle],
  [RESTART, 9.8, { s: 1 }, EASE.glide],
]);
const light = layer({ x: -170, s: 1 }, [
  [0.45, 2.55, { x: 200 }, EASE.glide],
  [UNFOLD, 4, { x: 0, s: 1.4 }, EASE.glide],
  [RESTART, 10, { x: -170, s: 1 }, EASE.glide],
]);

const surface = layer(CARD, [[UNFOLD, 3.9, SHEET, EASE.morph], [FOLD, 7.6, CARD, EASE.morph]]);

/* One orange object: truck, Done, Order again, truck */
const orange = layer(truckAt(0), [
  ...DRIVES.map(([a, b], i): Key => [a, b, truckAt(i + 1), EASE.inOut]),
  [UNFOLD, 3.9, DONE, EASE.morph],
  [FOLD, 7.6, AGAIN, EASE.morph],
  [RESTART, 9.6, truckAt(0), EASE.morph],
]);
const orangeShadow = layer({ o: 0 }, [[UNFOLD, 3.9, { o: 1 }], [RESTART, 9.3, { o: 0 }]]);
const truckX = layer({ x: 0, o: 1 }, [
  ...DRIVES.map(([a, b], i): Key => [a, b, { x: STEP * (i + 1) }, EASE.inOut]),
  [2.98, 3.1, { o: 0 }, EASE.fade],
  [5, 5.01, { x: 0 }, EASE.linear],
  [9.3, 9.5, { o: 1 }],
]);
const truckLean = layer({ r: 0, s: 1 }, [
  ...DRIVES.flatMap(([a, b]): Key[] => [[a, a + 0.2, { r: -9 }], [b - 0.15, b + 0.14, { r: 0 }, EASE.pop]]),
  [5, 5.01, { s: 0.5 }, EASE.linear],
  [9.3, 9.8, { s: 1 }, EASE.pop],
]);

/* Order card */
const logo = layer({ x: 266, y: 184, s: 1 }, [
  [UNFOLD, 3.9, { x: 558, y: 66 }, EASE.morph],
  [FOLD, 7.6, { x: 266, y: 184 }, EASE.morph],
]);
const heading = layer({ o: 1, y: 0 }, [[3, 3.14, { o: 0 }, EASE.fade], [5, 5.01, { y: 12 }, EASE.linear], [7.08, 7.5, { o: 1, y: 0 }]]);
const accepted = layer({ o: 1, y: 0 }, [[1.55, 1.75, { o: 0, y: -14 }], [5, 5.01, { y: 14 }, EASE.linear], [9.05, 9.4, { o: 1, y: 0 }]]);
const onTheWay = layer({ o: 0, y: 14 }, [[1.6, 1.95, { o: 1, y: 0 }], [2.42, 2.6, { o: 0, y: -14 }]], { reset: 5 });
const delivered = layer({ o: 0, y: 14, s: 1 }, [
  [2.46, 2.9, { o: 1, y: 0 }, EASE.pop],
  [3, 3.14, { o: 0 }, EASE.fade],
  [7.12, 7.5, { o: 1 }],
  [8.95, 9.12, { o: 0, y: -14 }],
], { reset: 9.5 });
const track = layer({ o: 1 }, [[3, 3.14, { o: 0 }, EASE.fade], [9.05, 9.45, { o: 1 }]]);
const fill = layer({ sx: 0.001 }, DRIVES.map(([a, b], i): Key => [a, b, { sx: (i + 1) / 3 }, EASE.inOut]), { reset: 5, origin: '0 50%' });
const nodes = DRIVES.map(([, b]) => layer({ s: 0.4, o: 0 }, [[b - 0.1, b + 0.3, { s: 1, o: 1 }, EASE.pop]], { reset: 5 }));
const names = DRIVES.map(([, b]) => layer({ o: 0.5 }, [[b - 0.1, b + 0.15, { o: 1 }]], { reset: 5 }));
const eta = layer({ o: 1, y: 0 }, [[2.42, 2.6, { o: 0, y: -10 }], [5, 5.01, { y: 10 }, EASE.linear], [9.15, 9.5, { o: 1, y: 0 }]]);
const arrived = layer({ o: 0, y: 10 }, [[2.5, 2.8, { o: 1, y: 0 }], [3, 3.14, { o: 0 }, EASE.fade]], { reset: 5 });
const dishes = [0, 1, 2].map((i) =>
  layer({ o: 1, s: 1 }, [[3, 3.14, { o: 0 }, EASE.fade], [5, 5.01, { s: 0.7 }, EASE.linear], [9.12 + i * 0.05, 9.6 + i * 0.05, { o: 1, s: 1 }, EASE.pop]]),
);

/* Rating sheet: the finger drags across, and each star lights as it passes */
const title = show(3.22, 6.72, 18);
const STAR_X = [0, 1, 2, 3, 4].map((i) => 394 + 86 * i);
const LIT = [4.06, 4.29, 4.36, 4.43, 4.58];
const stars = STAR_X.map((x, i) => ({
  place: layer({ x, y: 248, s: 1, o: 0 }, [
    [3.2 + i * 0.03, 3.65 + i * 0.03, { y: 232, o: 1 }],
    [FOLD, 7.6, { x: 266 + 46 * i, y: 316, s: 0.6 }, EASE.morph],
    [8.72, 8.86, { o: 0 }, EASE.fade],
  ], { reset: HIDDEN }),
  on: layer({ s: 0.4, o: 0, r: -40 }, [[LIT[i], LIT[i] + 0.45, { s: 1, o: 1, r: 0 }, EASE.pop]], { reset: HIDDEN }),
}));
const sparks = Array.from({ length: 9 }, (_, i) => {
  const angle = (i / 9) * Math.PI * 2 + 0.3;
  const far = i % 2 ? 92 : 68;
  return layer({ x: 0, y: 0, s: 1, o: 0 }, [
    [4.6, 4.63, { o: 1 }, EASE.linear],
    [4.63, 5.25, { x: Math.cos(angle) * far, y: Math.sin(angle) * far, s: 0.2, o: 0 }],
  ], { reset: 5.3 });
});
const helper = show(4.72, 6.72, 12);
const TAGS = ['Clear communication', 'Tasty', 'Fast delivery', 'Smooth experience', 'Other'];
const tagIn = [4.84, 4.8, 4.86, 4.92, 4.95].map((t) => show(t, 6.72, 16));
const PICKED: Record<number, number> = { 1: 5.5, 2: 5.95 };
const tagPress = TAGS.map((_, i) => (PICKED[i] ? T.press([PICKED[i]], 0.92) : undefined));
const tagOn = TAGS.map((_, i) =>
  PICKED[i] ? layer({ o: 0 }, [[PICKED[i] + 0.06, PICKED[i] + 0.2, { o: 1 }, EASE.fade]], { reset: 7.2 }) : undefined,
);
const pressDone = T.press([6.62], 0.955, '600px 567px');
const doneLabel = show(3.5, 6.72, 0);

/* Back on the order */
const thanks = show(7.24, 8.7, 12);
const pressAgain = T.press([AGAIN_TAP], 0.965, '600px 452px');
const againLabel = layer({ o: 0 }, [[7.15, 7.5, { o: 1 }], [8.82, 8.95, { o: 0 }, EASE.fade]]);
const againSpin = layer({ r: 0 }, [[AGAIN_TAP + 0.05, 9, { r: 360 }, EASE.inOut]], { reset: 9.1 });

const touchX = layer({ x: 1080 }, [
  [3.25, 3.95, { x: 428 }, EASE.glide],
  [4.05, 4.75, { x: 772 }, EASE.glide],
  [4.95, 5.45, { x: 630 }, EASE.glide],
  [5.62, 5.9, { x: 792 }, EASE.glide],
  [6.1, 6.55, { x: 640 }, EASE.glide],
  [7.5, 8.3, { x: 610 }, EASE.glide],
  [8.8, 9.5, { x: 1080 }, EASE.glide],
]);
const touchY = layer({ y: 740 }, [
  [3.25, 3.95, { y: 268 }],
  [4.95, 5.45, { y: 396 }],
  [6.1, 6.55, { y: 572 }],
  [7.5, 8.3, { y: 456 }],
  [8.8, 9.5, { y: 740 }],
]);
const finger = layer({ s: 1 }, [
  [3.96, 4.05, { s: 0.74 }],
  [4.78, 5, { s: 1 }],
  ...[5.5, 5.95, 6.62, AGAIN_TAP].flatMap((t): Key[] => [[t, t + 0.09, { s: 0.74 }], [t + 0.1, t + 0.35, { s: 1 }]]),
]);

const STEPS = ['Accepted', 'Preparing', 'Delivering', 'Delivered'];
const DISHES = ['pho-bo', 'pho-chai', 'mien'];

export function GudFoodScene({ project, label }: { project: Project; label: string }) {
  return (
    <CardScene label={label} stage={project.stage} css={T.css()} className="gs">
      <div className="shot-light" style={light} />
      <div className="shot-fill" style={camera}>
        <div className="shot-surface gs-surface" style={surface} />

        <img className="shot-at gs-logo" style={logo} src="/images/motion/hanh.png" alt="" />
        <div className="gs-heading" style={heading}>
          <b>Hanh cafe &amp; market</b>
          <span>21.10.24 · 4 items</span>
        </div>
        <span className="gs-pill" style={accepted}>
          Accepted
        </span>
        <span className="gs-pill gs-pill--way" style={onTheWay}>
          <Truck size={22} /> On the way
        </span>
        <span className="gs-pill gs-pill--done" style={delivered}>
          <Check size={22} strokeWidth={2.75} /> Delivered
        </span>

        <div className="shot-fill" style={track}>
          <span className="gs-rail" />
          <span className="gs-rail gs-fill" style={fill} />
          {STEPS.map((s, i) => (
            <span key={s} className="gs-step" style={{ left: 310 + STEP * i }}>
              <i />
              <i className="is-on" style={i ? nodes[i - 1] : undefined} />
              <b style={i ? names[i - 1] : undefined}>{s}</b>
            </span>
          ))}
        </div>
        {DISHES.map((dish, i) => (
          <img key={dish} className="gs-dish" style={{ ...dishes[i], left: 266 + i * 46 }} src={`/images/motion/${dish}.jpg`} alt="" />
        ))}
        <span className="gs-eta" style={eta}>
          Estimated arrival <b>15–20 min</b>
        </span>
        <span className="gs-eta" style={arrived}>
          Delivered at <b>14:32</b>
        </span>

        <span className="gs-title" style={title}>
          How was your order?
        </span>
        {stars.map((star, i) => (
          <span key={i} className="shot-at gs-star" style={star.place}>
            <img src="/images/motion/star-off.svg" alt="" />
            <img src="/images/motion/star-on.svg" alt="" style={star.on} />
          </span>
        ))}
        {sparks.map((style, i) => (
          <span key={i} className={`gs-spark${i % 2 ? ' is-alt' : ''}`} style={style} />
        ))}
        <span className="gs-helper" style={helper}>
          Happy to hear that! What did you like?
        </span>
        <div className="gs-tags">
          {TAGS.map((tag, i) => (
            <span key={tag} style={tagIn[i]}>
              <span className="gs-tag" style={tagPress[i]}>
                {tag}
                {tagOn[i] && (
                  <span className="gs-tag-on" style={tagOn[i]}>
                    {tag}
                  </span>
                )}
              </span>
            </span>
          ))}
        </div>
        <span className="gs-thanks" style={thanks}>
          Thanks for the feedback!
        </span>

        <div className="shot-fill" style={pressDone}>
          <div className="shot-fill" style={pressAgain}>
            <div className="shot-surface gs-orange" style={orange}>
              <div className="gs-orange-shadow" style={orangeShadow} />
            </div>
            <span className="gs-label gs-label--done" style={doneLabel}>
              Done
            </span>
            <span className="gs-label gs-label--again" style={againLabel}>
              Order again
              <span style={againSpin}>
                <RotateCw size={28} strokeWidth={2.25} />
              </span>
            </span>
            <span className="gs-truck" style={truckX}>
              <span style={truckLean}>
                <Truck size={32} />
              </span>
            </span>
          </div>
        </div>

        <div className="shot-at" style={touchX}>
          <div className="shot-at" style={touchY}>
            <div className="shot-touch" style={finger} />
          </div>
        </div>
      </div>
    </CardScene>
  );
}
