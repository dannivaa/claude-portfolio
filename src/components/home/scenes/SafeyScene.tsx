/* eslint-disable @next/next/no-img-element -- decorative scene assets exported from Figma */
import { CardScene } from '@/components/home/scenes/CardScene';
import { DrawnCheck, Surface } from '@/components/home/scenes/parts';
import { EASE, shot, type Rect } from '@/components/home/scenes/shot';
import type { Project } from '@/lib/projects';

// Safey, built on Danylo's Figma motion (frame "01", 1500x844): the same screens, the same
// push-in on Get AI+ and the same camera stops on the paywall. What changed is how one becomes
// the next: the orange pill swells into the paywall. Paying stays inside the trial button, as in
// Figma: Processing, then Payment successful, then the camera pulls back home.

const T = shot('sf', 10);
const { layer, show, surface } = T;

/** The camera easing from the Figma timeline. */
const CAMERA = 'cubic-bezier(0.3, 0, 0.35, 1)';

/* The pill sits in the header, so its two rects match the home screen at 1x and 2x */
const PILL: Rect = { x: 648, y: 67, w: 80, h: 34, rad: 17 };
const PILL_CLOSE: Rect = { x: 733, y: 196, w: 160, h: 68, rad: 34 };
const LIST: Rect = { x: 470, y: 214, w: 560, h: 587, rad: 32 };

const TAP = 1.08;
const OPEN = 1.2; // pill to paywall
const PAY = 5.42;
const RETURN = 8.15; // paywall to home
const AWAY = 5; // the home screen is long out of sight
const GONE = 9; // so is the paywall

/* Home: pushed in, then its pieces leave the frame in different directions */
const home = layer({ x: 0, y: 0, s: 1 }, [
  [0.15, 0.95, { x: 187, y: 484, s: 2 }, CAMERA],
  [AWAY, AWAY + 0.01, { x: 0, y: 0 }, EASE.linear],
  [RETURN, 9.15, { s: 1 }, 'cubic-bezier(0.626, 0, 0.297, 1)'],
]);
const homeIn = layer({ o: 1 }, [[2.1, 2.11, { o: 0 }, EASE.linear], [RETURN + 0.15, 9.05, { o: 1 }, EASE.fade]]);
const restingPill = layer({ o: 0 }, [[AWAY, AWAY + 0.01, { o: 1 }, EASE.linear], [9.7, 9.71, { o: 0 }, EASE.linear]]);
const header = layer({ y: 0, o: 1 }, [[OPEN, 1.75, { y: -130, o: 0 }]], { reset: AWAY });
const chips = layer({ y: 0, o: 1 }, [[OPEN, 1.7, { y: -90, o: 0 }]], { reset: AWAY });
const photo = layer({ y: 0, r: 0, s: 1 }, [[OPEN, 2, { y: 430, r: 7, s: 0.92 }, EASE.glide]], { reset: AWAY });
const glow = layer({ o: 1 }, [[OPEN, 1.8, { o: 0 }, EASE.fade]], { reset: AWAY });

/* The pill opens into the paywall. It turns to glass by way of white, because a straight
   crossfade from orange goes muddy over the blue */
const opening = surface(PILL, [
  [0.15, 0.95, PILL_CLOSE, CAMERA],
  [OPEN, 2.05, LIST, EASE.morph],
], { reset: AWAY });
const orangeFill = layer({ o: 1 }, [[1.4, 1.41, { o: 0 }, EASE.linear], [9.6, 9.61, { o: 1 }, EASE.linear]]);
const whiteFill = layer({ o: 0 }, [
  [1.26, 1.4, { o: 1 }, EASE.fade],
  [1.42, 1.9, { o: 0 }, EASE.fade],
]);
const pressPill = T.press([TAP], 0.92, '813px 230px');
const pillLabel = layer({ x: 648, y: 67, s: 1, o: 1 }, [
  [0.15, 0.95, { x: 733, y: 196, s: 2 }, CAMERA],
  [OPEN, 1.34, { o: 0 }, EASE.fade],
  [AWAY, AWAY + 0.01, { x: 648, y: 67, s: 1 }, EASE.linear],
  [9.6, 9.61, { o: 1 }, EASE.linear],
]);

/* Paywall: the whole offer first, then the plan and the button, as in the Figma camera */
const paywall = layer({ s: 1.6, y: 101 }, [[3.25, 4.05, { s: 2.3, y: -736 }, CAMERA]], { reset: GONE });
const heading = show(1.55, GONE, 24);
const panel = layer({ o: 0 }, [[1.5, 1.95, { o: 1 }, EASE.fade]], { reset: GONE });
const list = show(1.5, GONE, 24);
const column = layer({ o: 0, y: -30 }, [[2.15, 2.6, { o: 1, y: 0 }]], { reset: GONE });
const MARKS = [2.28, 2.38, 2.47, 2.55, 2.62, 2.68, 2.73, 2.77];
const marks = MARKS.map((t) => ({
  dot: layer({ s: 0.4, o: 0 }, [[t, t + 0.45, { s: 1, o: 1 }, EASE.pop]], { reset: GONE }),
  mark: layer({ d: 1 }, [[t + 0.05, t + 0.28, { d: 0 }]], { reset: GONE }),
}));
const plans = show(3.3, GONE, 26);
const trial = show(3.4, GONE, 26);
const payIn = layer({ o: 1 }, [[RETURN, 8.55, { o: 0 }, EASE.fade]], { reset: GONE + 0.4 });
const pressPlans = T.press([4.42], 0.985);
const thumb = layer({ x: 0 }, [[4.5, 5, { x: 171 }, EASE.morph]], { reset: GONE });
const monthly = layer({ o: 1 }, [[4.5, 4.75, { o: 0.6 }, EASE.fade]], { reset: GONE });
const yearly = layer({ o: 0.6 }, [[4.55, 4.8, { o: 1 }, EASE.fade]], { reset: GONE });
const badge = layer({ s: 1, r: 0 }, [
  [4.68, 4.8, { s: 1.3, r: -6 }],
  [4.8, 5.2, { s: 1, r: 0 }, EASE.pop],
]);

/* Paying: the button keeps its place and only its label changes */
const pressTrial = T.press([PAY], 0.955);
const startLabel = layer({ o: 1 }, [[PAY + 0.16, 5.86, { o: 0 }, EASE.fade]], { reset: GONE + 0.2 });
const processing = layer({ o: 0 }, [[5.84, 6.12, { o: 1 }, EASE.fade], [7, 7.24, { o: 0 }, EASE.fade]]);
const spinner = layer({ r: 0 }, [[5.84, 7.24, { r: 720 }, EASE.linear]], { reset: GONE });
const success = layer({ o: 0 }, [[7.22, 7.5, { o: 1 }, EASE.fade]], { reset: GONE + 0.2 });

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
    <CardScene label={label} stage={project.stage} css={T.css()} className="sfy" width={1500} height={844} bleed={40}>
      <img className="sfy-bg" src={`${A}/bg.svg`} alt="" />

      <div className="sfy-main" style={home}>
        <div className="sfy-main-content" style={homeIn}>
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
            <span className="sfy-getai sfy-pill" style={restingPill}>
              Get AI+
            </span>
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

      <div className="shot-fill" style={payIn}>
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
            <div className="sfy-trial-btn" style={pressTrial}>
              <span className="sfy-trial-label" style={startLabel}>
                Start 3-day free trial
              </span>
              <span className="sfy-trial-label" style={processing}>
                <img className="sfy-spinner" src={`${A}/spinner.svg`} alt="" style={spinner} />
                Processing
              </span>
              <span className="sfy-trial-label" style={success}>
                Payment successful!
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="shot-fill" style={pressPill}>
        <Surface className="sfy-orange" parts={opening} style={orangeFill} />
        <Surface className="sfy-orange-white" parts={opening} style={whiteFill} />
        <span className="shot-at sfy-getai" style={pillLabel}>
          Get AI+
        </span>
      </div>

      <div className="shot-at" style={touchX}>
        <div className="shot-at" style={touchY}>
          <div className="shot-touch" style={finger} />
        </div>
      </div>
    </CardScene>
  );
}
