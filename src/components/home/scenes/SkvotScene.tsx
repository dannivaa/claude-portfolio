import type { CSSProperties } from 'react';
import { CardScene } from '@/components/home/scenes/CardScene';
import { EASE, shot, type Key, type Rect } from '@/components/home/scenes/shot';
import type { Project } from '@/lib/projects';

// Skvot: the countdown is the lead. The task with a deadline floods the frame with its clock,
// the clock settles into the task, and Extend deadline floods it again while the hours roll
// from 08 to 32. Hard edges and black outlines come from the app's own interface.

const T = shot('sk', 9.6);
const { layer, show } = T;

const ROW: Rect = { x: 274, y: 226, w: 652, h: 122, rad: 0 };
const FULL: Rect = { x: -40, y: -40, w: 1280, h: 755, rad: 0 };
const TASK: Rect = { x: 230, y: 38, w: 740, h: 599, rad: 0 };
const BUTTON: Rect = { x: 266, y: 532, w: 668, h: 76, rad: 0 };

const FLOOD = 1; // row to clock
const OPEN = 2.9; // clock to task
const EXTEND = 5.65; // button to clock
const LAND = 7.75; // clock back to the row
const COVERED = 7.4;

/* The clock is one element throughout, authored at full size and scaled down */
const DIGIT = 330;
const clock = layer({ x: 768, y: 264, s: 0.13, o: 1 }, [
  [FLOOD, 1.75, { x: 84, y: 128, s: 1 }, EASE.morph],
  [OPEN, 3.65, { x: 766, y: 62, s: 0.162 }, EASE.morph],
  [EXTEND, 6.35, { x: 84, y: 128, s: 1 }, EASE.morph],
  [LAND, 8.45, { x: 768, y: 264, s: 0.13 }, EASE.settle],
  [8.5, 8.65, { o: 0 }, EASE.fade],
  [8.85, 9.1, { o: 1 }, EASE.fade],
]);
const clockRed = layer({ o: 1 }, [[EXTEND, 5.95, { o: 0 }, EASE.fade]], { reset: 8.7 });
const clockWhite = layer({ o: 0 }, [[EXTEND, 5.95, { o: 1 }, EASE.fade]], { reset: 8.7 });
const hourTens = layer({ y: 0 }, [[6.2, 7.05, { y: -3 * DIGIT }, EASE.settle]], { reset: 8.7 });
const hourOnes = layer({ y: 0 }, [[6.1, 7.15, { y: -4 * DIGIT }, EASE.settle]], { reset: 8.7 });
const seconds = layer({ y: 0 }, [2, 3, 4, 5, 6, 7, 8].map((t, i): Key => [t, t + 0.22, { y: -DIGIT * (i + 1) }]), { reset: 8.7 });

const camera = layer({ s: 1 }, [
  [1.8, 2.85, { s: 1.04 }, EASE.glide],
  [OPEN, 3.65, { s: 1 }, EASE.settle],
  [4.4, 5.5, { s: 1.03 }, EASE.glide],
  [6.4, 7.7, { s: 1.07 }, EASE.glide],
  [LAND, 8.5, { s: 1 }, EASE.settle],
]);
const light = layer({ x: 0, y: 0 }, [[2.9, 5, { x: 180, y: 60 }, EASE.glide], [7.7, 9.2, { x: 0, y: 0 }, EASE.glide]]);

/* Roadmap */
const road = layer({ s: 1, o: 1, y: 0 }, [
  [2, 2.01, { s: 0.84, o: 0.4, y: -40 }, EASE.linear],
  [LAND, 8.55, { s: 1, o: 1, y: 0 }, EASE.settle],
]);
const pressRow = T.press([0.88], 0.98, '600px 287px');
const surface = layer({ ...ROW, o: 1 }, [
  [FLOOD, 1.75, FULL, EASE.morph],
  [OPEN, 3.65, TASK, EASE.morph],
  [COVERED, COVERED + 0.01, { ...ROW, o: 0 }, EASE.linear],
  [8.6, 8.61, { o: 1 }, EASE.linear],
]);
const paper = layer({ o: 0 }, [[OPEN + 0.05, 3.35, { o: 1 }, EASE.fade]], { reset: COVERED });
const rowText = layer({ o: 1, x: 0 }, [[0.98, 1.1, { o: 0 }, EASE.fade], [2, 2.01, { x: -14 }, EASE.linear], [8.45, 8.85, { o: 1, x: 0 }]]);

const caption = show(1.42, 2.84, 26);

/* Task */
const head = show(3.12, EXTEND, 0);
const titleIn = show(3.18, EXTEND);
const segIn = show(3.26, EXTEND);
const bodyIn = show(3.32, EXTEND);
const thumb = layer({ x: 0 }, [[4.38, 4.85, { x: 334 }, EASE.morph]], { reset: COVERED });
const lecture = layer({ o: 1, x: 0 }, [[4.36, 4.52, { o: 0, x: -30 }]], { reset: COVERED });
const homework = layer({ o: 0, x: 40 }, [[4.44, 4.9, { o: 1, x: 0 }]], { reset: COVERED });
const pressExtend = T.press([5.52], 0.96, '600px 570px');
const button = layer({ ...BUTTON, y: BUTTON.y + 22, o: 0 }, [
  [3.36, 3.9, { y: BUTTON.y, o: 1 }],
  [EXTEND, 6.35, FULL, EASE.morph],
  [LAND, 8.5, ROW, EASE.settle],
  [8.62, 8.63, { o: 0 }, EASE.linear],
], { reset: 9 });
const buttonLabel = layer({ o: 0 }, [[3.45, 3.85, { o: 1 }], [EXTEND, 5.77, { o: 0 }, EASE.fade]]);
const gained = layer({ o: 0, y: 40 }, [[6.62, 7.1, { o: 1, y: 0 }], [LAND - 0.06, 7.8, { o: 0 }, EASE.fade]], { reset: 8.5 });

const touchX = layer({ x: 1040 }, [
  [0.1, 0.8, { x: 640 }, EASE.glide],
  [1.3, 2, { x: 1040 }, EASE.glide],
  [3.5, 4.2, { x: 768 }, EASE.glide],
  [4.8, 5.42, { x: 640 }, EASE.glide],
  [6, 6.8, { x: 1040 }, EASE.glide],
]);
const touchY = layer({ y: 740 }, [
  [0.1, 0.8, { y: 300 }],
  [1.3, 2, { y: 740 }],
  [3.5, 4.2, { y: 240 }],
  [4.8, 5.42, { y: 574 }],
  [6, 6.8, { y: 740 }],
]);
const finger = T.press([0.88, 4.3, 5.52], 0.74, '0 0');

const ROWS = [
  { title: '67/ Online meeting with the client', time: '19:30 · 04.04' },
  { title: '68/ Feedback session', time: '19:30 · 09.04' },
];

function Clock({ className, style }: { className: string; style: CSSProperties }) {
  const digit = (chars: string, run?: CSSProperties) => (
    <span className="ks-digit">
      <span style={run}>
        {[...chars].map((c, i) => (
          <i key={i}>{c}</i>
        ))}
      </span>
    </span>
  );
  return (
    <span className={`ks-clock ${className}`} style={style}>
      {digit('0123', hourTens)}
      {digit('89012', hourOnes)}
      <b>:</b>
      {digit('1')}
      {digit('3')}
      <b>:</b>
      {digit('2')}
      {digit('76543210', seconds)}
    </span>
  );
}

export function SkvotScene({ project, label }: { project: Project; label: string }) {
  return (
    <CardScene label={label} stage={project.stage} css={T.css()} className="ks">
      <div className="shot-light" style={light} />
      <div className="shot-fill" style={camera}>
        <div className="ks-road" style={road}>
          <p className="ks-h">This week</p>
          <div className="ks-chips">
            <span>All</span>
            <span className="is-on">UX/UI Designer</span>
            <span>System Game Designer</span>
          </div>
          {ROWS.map((row, i) => (
            <div key={row.title} className="ks-row" style={{ top: 300 + i * 122 }}>
              <b>{row.title}</b>
              <small>Lecture</small>
              <span>{row.time}</span>
            </div>
          ))}
        </div>

        <div className="shot-fill" style={pressRow}>
          <div className="shot-surface ks-surface" style={surface}>
            <div className="ks-paper" style={paper} />
          </div>
          <div className="ks-first" style={rowText}>
            <b>66/ Prepare for a briefing with a real client</b>
            <small>Deadline</small>
          </div>
        </div>
        <p className="ks-caption" style={caption}>
          66/ Prepare for a briefing with a real client
        </p>

        <span className="ks-back" style={head}>
          ←
        </span>
        <p className="ks-title" style={titleIn}>
          66/ Prepare for a briefing with a real client
        </p>
        <div className="ks-seg" style={segIn}>
          <span className="ks-thumb" style={thumb} />
          <span>Lecture</span>
          <span>Homework</span>
        </div>
        <div className="ks-body" style={bodyIn}>
          <div style={lecture}>
            <p>
              <b>Lecture · 19:30, 02.04</b>
            </p>
            <p>How to run a first briefing with a real client: goals, questions and expectations.</p>
            <p>— Recording, 1 h 24 min</p>
          </div>
          <div style={homework}>
            <p>
              <b>Hi!</b> Your next homework: prepare questions for a briefing with a real client.
            </p>
            <p>— Read the brief</p>
            <p>— Prepare questions for the client meeting</p>
          </div>
        </div>

        <div className="shot-fill" style={pressExtend}>
          <div className="shot-surface ks-button" style={button} />
          <span className="ks-button-label" style={buttonLabel}>
            Extend deadline
          </span>
        </div>
        <p className="ks-gained" style={gained}>
          Deadline +24 hours
        </p>
        <div className="shot-at" style={clock}>
          <Clock className="is-red" style={clockRed} />
          <Clock className="is-white" style={clockWhite} />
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
