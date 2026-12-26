/* eslint-disable @next/next/no-img-element -- decorative scene assets exported from Figma */
import { CardScene } from '@/components/home/scenes/CardScene';
import { DrawnCheck } from '@/components/home/scenes/parts';
import { EASE, shot, type Rect } from '@/components/home/scenes/shot';
import type { Project } from '@/lib/projects';

// Safey, built on Danylo's Figma motion (frame "01", 1500x844): the same screens, the same
// push-in on Get AI+ and the same camera stops on the paywall. What changed is how one becomes
// the next. The orange pill swells into the paywall, the trial button folds into its spinner,
// and the payment floods the frame before shrinking back into the pill.

const T = shot('sf', 10);
const { layer, show } = T;

/** The camera easing from the Figma timeline. */
const CAMERA = 'cubic-bezier(0.3, 0, 0.35, 1)';

/* The pill sits in the header, so its two rects match the home screen at 1x and 2x */
const PILL: Rect = { x: 648, y: 67, w: 80, h: 34, rad: 17 };
const PILL_CLOSE: Rect = { x: 733, y: 196, w: 160, h: 68, rad: 34 };
const LIST: Rect = { x: 470, y: 214, w: 560, h: 587, rad: 32 };
const TRIAL: Rect = { x: 347.5, y: 362, w: 805, h: 129, rad: 64.5 };
const SPINNER: Rect = { x: 685.5, y: 362, w: 129, h: 129, rad: 64.5 };
const FULL: Rect = { x: -40, y: -40, w: 1580, h: 924, rad: 0 };

const TAP = 1.08;
const OPEN = 1.2; // pill to paywall
const PAY = 5.42;
const FLOOD = 6.95; // spinner to payment
const RETURN = 8.2; // payment to pill
const COVERED = 7.8; // the flood hides everything behind it

/* Home: pushed in, then its pieces leave the frame in different directions */
const home = layer({ x: 0, y: 0, s: 1 }, [
  [0.15, 0.95, { x: 187, y: 484, s: 2 }, CAMERA],
  [COVERED, COVERED + 0.01, { x: 0, y: 0, s: 1.14 }, EASE.linear],
  [RETURN, 9.05, { s: 1 }, EASE.settle],
]);
const header = layer({ y: 0, o: 1 }, [[OPEN, 1.75, { y: -130, o: 0 }]], { reset: COVERED });
const chips = layer({ y: 0, o: 1 }, [[OPEN, 1.7, { y: -90, o: 0 }]], { reset: COVERED });
const photo = layer({ y: 0, r: 0, s: 1 }, [[OPEN, 2, { y: 430, r: 7, s: 0.92 }, EASE.glide]], { reset: COVERED });
const glow = layer({ o: 1 }, [[OPEN, 1.8, { o: 0 }, EASE.fade]], { reset: COVERED });

/* One orange object: pill, paywall, trial button, spinner, payment, pill */
const orange = layer({ ...PILL, o: 1 }, [
  [0.15, 0.95, PILL_CLOSE, CAMERA],
  [OPEN, 2.05, LIST, EASE.morph],
  [2.1, 2.11, { o: 0 }, EASE.linear],
  [5.2, 5.21, TRIAL, EASE.linear],
  [5.22, 5.23, { o: 1 }, EASE.linear],
  [PAY + 0.12, 6.1, SPINNER, EASE.morph],
  [FLOOD, 7.6, FULL, EASE.settle],
  [RETURN, 9.05, PILL, EASE.settle],
]);
// Orange turns to glass by way of white: a straight crossfade over the blue goes muddy
const orangeFill = layer({ o: 1 }, [[1.48, 1.56, { o: 0 }, EASE.linear]], { reset: 5.1 });
const whiteFill = layer({ o: 0 }, [
  [1.28, 1.48, { o: 1 }, EASE.fade],
  [1.56, 2.05, { o: 0 }, EASE.fade],
]);
const glassFill = layer({ o: 0 }, [[1.48, 1.56, { o: 1 }, EASE.linear]], { reset: 5.1 });
const pressPill = T.press([TAP], 0.92, '813px 230px');
const pressTrial = T.press([PAY], 0.955, '750px 426px');
const pillLabel = layer({ x: 648, y: 67, s: 1, o: 1 }, [
  [0.15, 0.95, { x: 733, y: 196, s: 2 }, CAMERA],
  [OPEN, 1.34, { o: 0 }, EASE.fade],
  [3, 3.01, { x: 648, y: 67, s: 1 }, EASE.linear],
  [8.72, 9.05, { o: 1 }, EASE.fade],
]);

/* Paywall: the whole offer first, then the plan and the button, as in the Figma camera */
const paywall = layer({ s: 1.6, y: 101 }, [[3.25, 4.05, { s: 2.3, y: -736 }, CAMERA]], { reset: COVERED });
const heading = show(1.55, COVERED, 24);
const panel = layer({ o: 0 }, [[2.09, 2.1, { o: 1 }, EASE.linear]], { reset: COVERED });
const list = show(1.68, COVERED, 24);
const column = layer({ o: 0, y: -30 }, [[2.15, 2.6, { o: 1, y: 0 }]], { reset: COVERED });
const MARKS = [2.28, 2.38, 2.47, 2.55, 2.62, 2.68, 2.73, 2.77];
const marks = MARKS.map((t) => ({
  dot: layer({ s: 0.4, o: 0 }, [[t, t + 0.45, { s: 1, o: 1 }, EASE.pop]], { reset: COVERED }),
  mark: layer({ d: 1 }, [[t + 0.05, t + 0.28, { d: 0 }]], { reset: COVERED }),
}));
const plans = show(3.3, COVERED, 26);
const trial = layer(
  { o: 0, y: 26 },
  [
    [3.4, 3.95, { o: 1, y: 0 }],
    [5.24, 5.25, { o: 0 }, EASE.linear],
  ],
  { reset: COVERED },
);
const pressPlans = T.press([4.42], 0.985);
const thumb = layer({ x: 0 }, [[4.5, 5, { x: 171 }, EASE.morph]], { reset: COVERED });
const monthly = layer({ o: 1 }, [[4.5, 4.75, { o: 0.6 }, EASE.fade]], { reset: COVERED });
const yearly = layer({ o: 0.6 }, [[4.55, 4.8, { o: 1 }, EASE.fade]], { reset: COVERED });
const badge = layer({ s: 1, r: 0 }, [
  [4.68, 4.8, { s: 1.3, r: -6 }],
  [4.8, 5.2, { s: 1, r: 0 }, EASE.pop],
]);

/* Paying */
const startLabel = layer({ o: 0 }, [
  [5.22, 5.23, { o: 1 }, EASE.linear],
  [PAY + 0.1, 5.68, { o: 0 }, EASE.fade],
]);
const spinner = layer(
  { o: 0, r: 0 },
  [
    [5.8, 6, { o: 1, r: 90 }, EASE.linear],
    [6, 6.9, { r: 640 }, EASE.inOut],
    [6.9, 7.05, { o: 0 }, EASE.fade],
  ],
  { reset: 7.2 },
);
const paid = show(7.12, RETURN - 0.04, 40);
const paidMark = {
  dot: layer(
    { s: 0.5, o: 0 },
    [
      [7.05, 7.55, { s: 1, o: 1 }, EASE.pop],
      [RETURN - 0.04, 8.34, { o: 0 }, EASE.fade],
    ],
    { reset: 8.6 },
  ),
  mark: layer({ d: 1 }, [[7.2, 7.5, { d: 0 }]], { reset: 8.6 }),
};

const touchX = layer({ x: 1240 }, [
  [0.2, 0.98, { x: 815 }, EASE.glide],
  [1.4, 2.2, { x: 1240 }, EASE.glide],
  [3.6, 4.32, { x: 960 }, EASE.glide],
  [4.75, 5.32, { x: 790 }, EASE.glide],
  [5.9, 6.7, { x: 1240 }, EASE.glide],
]);
const touchY = layer({ y: 920 }, [
  [0.2, 0.98, { y: 236 }],
  [1.4, 2.2, { y: 920 }],
  [3.6, 4.32, { y: 236 }],
  [4.75, 5.32, { y: 440 }],
  [5.9, 6.7, { y: 920 }],
]);
const finger = T.press([TAP, 4.42, PAY], 0.74, '0 0');

const CHIPS = [
  { label: 'Romance', icon: 'romance', width: 107 },
  { label: 'Sport', icon: 'sport', width: 84 },
  { label: 'Vampire', icon: 'vampire', width: 99 },
];

const FEATURES: [name: string, free: boolean][] = [
  ['Basic chat model', true],
  ['Video calls', true],
  ['Unlimited messages', true],
  ['No ads', false],
  ['Voice messages', false],
  ['No slow mode', false],
  ['Better intelligence', false],
  ['Longer responses', false],
];

const A = '/images/motion/safey';

export function SafeyScene({ project, label }: { project: Project; label: string }) {
  return (
    <CardScene label={label} stage={project.stage} css={T.css()} className="sfy" width={1500} height={844}>
      <img className="sfy-bg" src={`${A}/bg.svg`} alt="" />

      <div className="sfy-main" style={home}>
        <div className="sfy-main-content">
          <img className="sfy-glow" src={`${A}/glow.svg`} alt="" style={glow} />
          <div className="sfy-deck" style={photo}>
            <span className="sfy-stack sfy-stack--back" />
            <span className="sfy-stack sfy-stack--mid" />

            <div className="sfy-photo">
              <img className="sfy-photo-img" src={`${A}/emily.jpg`} alt="" />
              <span className="sfy-photo-shade" />
              <div className="sfy-photo-info">
                <p className="sfy-name">
                  Emily
                  <img src={`${A}/name-icon-1.svg`} alt="" />
                  <img src={`${A}/name-icon-2.svg`} alt="" />
                </p>
                <p className="sfy-age">Age: 25</p>
                <p className="sfy-bio">Loves reading, cozy time spending and deep conversations</p>
                <span className="sfy-chat">
                  <img src={`${A}/message-circle.svg`} alt="" />
                </span>
              </div>
            </div>

            <div className="sfy-tabs">
              <span className="sfy-tab is-on">
                <img src={`${A}/home-smile.svg`} alt="" />
                Home
              </span>
              <span className="sfy-tab">
                <img src={`${A}/message-chat-circle.svg`} alt="" />
                Chat
              </span>
              <span className="sfy-tab">
                <img src={`${A}/user-03.svg`} alt="" />
                Profile
              </span>
            </div>
          </div>

          <div className="sfy-header" style={header}>
            <span className="sfy-logo">Safey</span>
            <span className="sfy-bell">
              <img src={`${A}/bell.svg`} alt="" />
            </span>
          </div>

          <div className="sfy-chips" style={chips}>
            <span className="sfy-chip is-on" style={{ width: 56 }}>
              All
            </span>
            {CHIPS.map((c) => (
              <span key={c.label} className="sfy-chip" style={{ width: c.width }}>
                <img src={`${A}/${c.icon}.svg`} alt="" />
                {c.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="sfy-pay" style={paywall}>
        <div className="sfy-text" style={heading}>
          <p className="sfy-title">Unlock AI+</p>
          <p className="sfy-sub">First 3 days free, then $6.67/month. Billed annually.</p>
        </div>

        <div className="sfy-list">
          <div className="sfy-list-panel sfy-list-glass" style={panel} />
          <div className="sfy-list-panel" style={list}>
            <span className="sfy-column" style={column} />
            <div className="sfy-list-head">
              <span>Free</span>
              <span>AI+</span>
            </div>
            {FEATURES.map(([name, free], i) => (
              <div key={name} className="sfy-row">
                <span>{name}</span>
                <span className="sfy-row-marks">
                  <img src={free ? `${A}/${i === 0 ? 'check' : 'check-2'}.svg` : `${A}/minus.svg`} alt="" />
                  <DrawnCheck className="sfy-mark" style={marks[i].dot} markStyle={marks[i].mark} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="sfy-toggle" style={plans}>
          <div className="sfy-toggle-body" style={pressPlans}>
            <span className="sfy-toggle-thumb" style={thumb} />
            <div className="sfy-plan sfy-plan--month" style={monthly}>
              <span className="sfy-price">$9.99</span>
              <span className="sfy-per">/month</span>
              <span className="sfy-plan-name">Monthly</span>
            </div>
            <div className="sfy-plan sfy-plan--year" style={yearly}>
              <span className="sfy-plan-name">Yearly</span>
              <span className="sfy-price">$79.99</span>
              <span className="sfy-per">/year</span>
              <span className="sfy-month">
                $6.67 <span>/month</span>
              </span>
            </div>
            <span className="sfy-badge" style={badge}>
              33% OFF
            </span>
          </div>
        </div>

        <div className="sfy-trial" style={trial}>
          <div className="sfy-trial-btn">Start 3-day free trial</div>
        </div>
      </div>

      <div className="shot-fill" style={pressPill}>
        <div className="shot-fill" style={pressTrial}>
          <div className="shot-surface sfy-orange" style={orange}>
            <div className="sfy-orange-fill" style={orangeFill} />
            <div className="sfy-orange-fill sfy-list-glass" style={glassFill} />
            <div className="sfy-orange-fill is-white" style={whiteFill} />
          </div>
          <span className="shot-at sfy-getai" style={pillLabel}>
            Get AI+
          </span>
          <span className="sfy-start" style={startLabel}>
            Start 3-day free trial
          </span>
          <img className="sfy-spinner" src={`${A}/spinner.svg`} alt="" style={spinner} />
        </div>
      </div>
      <DrawnCheck className="sfy-paid-mark" style={paidMark.dot} markStyle={paidMark.mark} />
      <p className="sfy-paid" style={paid}>
        Payment successful!
      </p>

      <div className="shot-at" style={touchX}>
        <div className="shot-at" style={touchY}>
          <div className="shot-touch" style={finger} />
        </div>
      </div>
    </CardScene>
  );
}
