import type { CSSProperties } from 'react';
import { Check, GraduationCap, Hourglass } from 'lucide-react';
import { CardScene } from '@/components/home/scenes/CardScene';
import { Surface } from '@/components/home/scenes/parts';
import { EASE, shot, type Key, type Rect } from '@/components/home/scenes/shot';
import type { Project } from '@/lib/projects';

// Skvot: the row with a deadline lifts out of the week's roadmap in the app's black outline and
// opens into the task, carrying its timer into the header. Extend deadline answers inside the
// button, the timer turns over from 08 to 32 hours, and the task folds back into its row.

const T = shot('sk', 9);
const { layer, show, surface } = T;

const ROW: Rect = { x: 266, y: 236, w: 668, h: 116, rad: 0 };
const TASK: Rect = { x: 250, y: 40, w: 700, h: 595, rad: 32 };
const inside = (r: Rect, by: number): Rect => ({ x: r.x + by, y: r.y + by, w: r.w - 2 * by, h: r.h - 2 * by, rad: r.rad });

const TAP = 0.88;
const OPEN = 1.02; // row to task
const EXTEND = 4.75;
const RETURN = 6.75; // task back to the row
const REWIND = 8.15; // the timer goes back to 08 for the next loop
const HIDDEN = 7.6;

const camera = layer({ s: 1 }, [
  [OPEN, 1.9, { s: 1.03 }, EASE.settle],
  [4.1, 5.5, { s: 1.06 }, EASE.glide],
  [RETURN, 7.8, { s: 1 }, EASE.settle],
]);
const pressRow = T.press([TAP], 0.985, '600px 294px');

/* The outline is a black surface with a white one just inside it; it thins out as the task opens */
const outline = surface(ROW, [
  [OPEN, 1.8, TASK, EASE.morph],
  [RETURN, 7.55, ROW, EASE.settle],
]);
const paper = surface(inside(ROW, 3), [
  [OPEN, 1.8, TASK, EASE.morph],
  [RETURN, 7.55, inside(ROW, 3), EASE.settle],
]);
const lifted = layer({ o: 0 }, [[TAP - 0.06, TAP + 0.06, { o: 1 }, EASE.fade], [7.6, 7.9, { o: 0 }, EASE.fade]]);
const shadow = layer({ o: 0 }, [[OPEN, 1.7, { o: 1 }], [RETURN, 7.4, { o: 0 }]]);

/* Carried from the row into the header */
const icon = layer({ x: 290, y: 258 }, [
  [OPEN, 1.8, { x: 744, y: 69 }, EASE.morph],
  [RETURN, 7.55, { x: 290, y: 258 }, EASE.settle],
]);
const timer = layer({ x: 730, y: 257 }, [
  [OPEN, 1.8, { y: 71 }, EASE.morph],
  [RETURN, 7.55, { y: 257 }, EASE.settle],
]);
const before = layer({ o: 1, y: 0 }, [[EXTEND + 0.3, EXTEND + 0.6, { o: 0, y: -22 }], [7, 7.01, { y: 0 }, EASE.linear], [REWIND, REWIND + 0.4, { o: 1 }, EASE.fade]]);
const after = layer({ o: 0, y: 22 }, [[EXTEND + 0.38, EXTEND + 0.8, { o: 1, y: 0 }], [REWIND, REWIND + 0.4, { o: 0 }, EASE.fade]], { reset: 8.7 });
// Seconds change on the beat, without rolling, the way a digital clock does
const seconds = layer({ y: 0 }, [1, 2, 3, 4, 5, 6, 7].map((t, i): Key => [t, t + 0.01, { y: -32 * (i + 1) }, EASE.linear]), { reset: 8.58 });

const rowText = layer({ o: 1 }, [[OPEN, OPEN + 0.14, { o: 0 }, EASE.fade], [7.08, 7.38, { o: 1 }, EASE.fade]]);
const due = layer({ o: 1 }, [[5, 5.01, { o: 0 }, EASE.linear], [REWIND, REWIND + 0.4, { o: 1 }, EASE.fade]]);
const extended = layer({ o: 0 }, [[5, 5.01, { o: 1 }, EASE.linear], [REWIND, REWIND + 0.4, { o: 0 }, EASE.fade]]);

/* Task */
const head = show(1.16, RETURN, 10);
const title = show(1.2, RETURN, 16);
const tabs = show(1.26, RETURN, 16);
const body = show(1.32, RETURN, 16);
const action = show(1.38, RETURN, 16);
const thumb = layer({ x: 0 }, [[3.02, 3.42, { x: 310 }, EASE.morph]], { reset: HIDDEN });
const lecture = layer({ o: 1 }, [[3.02, 3.2, { o: 0 }, EASE.fade]], { reset: HIDDEN });
const homework = layer({ o: 0, y: 12 }, [[3.14, 3.6, { o: 1, y: 0 }]], { reset: HIDDEN });
const pressExtend = T.press([EXTEND - 0.1], 0.965);
const ask = layer({ o: 1 }, [[EXTEND + 0.3, EXTEND + 0.31, { o: 0 }, EASE.linear]], { reset: HIDDEN });
const answer = layer({ o: 0 }, [[EXTEND + 0.04, EXTEND + 0.28, { o: 1 }, EASE.fade]], { reset: HIDDEN });

const touchX = layer({ x: 1040 }, [
  [0.05, 0.8, { x: 640 }, EASE.glide],
  [1.2, 1.9, { x: 1040 }, EASE.glide],
  [2.2, 2.86, { x: 790 }, EASE.glide],
  [3.9, 4.55, { x: 650 }, EASE.glide],
  [5.1, 5.9, { x: 1040 }, EASE.glide],
]);
const touchY = layer({ y: 740 }, [
  [0.05, 0.8, { y: 312 }],
  [1.2, 1.9, { y: 740 }],
  [2.2, 2.86, { y: 262 }],
  [3.9, 4.55, { y: 580 }],
  [5.1, 5.9, { y: 740 }],
]);
const finger = T.press([TAP, 2.94, EXTEND - 0.1], 0.74, '0 0');

const ROWS = [
  { title: '67/ Online meeting with the client', date: '04.04' },
  { title: '68/ Feedback session', date: '09.04' },
];
const SECONDS = ['27', '26', '25', '24', '23', '22', '21', '20'];

function Timer({ hours, className, style }: { hours: string; className: string; style: CSSProperties }) {
  return (
    <span className={`ks-timer ${className}`} style={style}>
      {hours}:13:
      <span className="ks-seconds">
        <span style={seconds}>
          {SECONDS.map((s) => (
            <i key={s}>{s}</i>
          ))}
        </span>
      </span>
    </span>
  );
}

export function SkvotScene({ project, label }: { project: Project; label: string }) {
  return (
    <CardScene label={label} stage={project.stage} css={T.css()} className="ks">
      <div className="shot-fill" style={camera}>
        <div className="ks-road">
          <p className="ks-h">This week</p>
          <div className="ks-chips">
            <span>All</span>
            <span className="is-on">UX/UI Designer</span>
            <span>System Game Designer</span>
          </div>
          {ROWS.map((row, i) => (
            <div key={row.title} className="ks-row" style={{ top: 292 + i * 104 }}>
              <GraduationCap size={34} strokeWidth={2} />
              <b>{row.title}</b>
              <small>Lecture</small>
              <span>
                19:30
                <br />
                {row.date}
              </span>
            </div>
          ))}
        </div>

        <div className="shot-fill" style={pressRow}>
          <div className="shot-fill" style={lifted}>
            <Surface className="ks-outline" parts={outline} shadeStyle={shadow} />
            <Surface className="ks-paper" parts={paper} />
          </div>
          <div className="ks-first" style={rowText}>
            <b>66/ Prepare for a briefing with a real client</b>
            <small className="is-red" style={due}>
              Deadline
            </small>
            <small style={extended}>Extended by 24 hours</small>
          </div>
        </div>

        <div className="ks-head" style={head}>
          <span className="ks-back">←</span>
        </div>
        <p className="ks-title" style={title}>
          66/ Prepare for a briefing with a real client
        </p>
        <div className="ks-seg" style={tabs}>
          <span className="ks-thumb" style={thumb} />
          <span>Lecture</span>
          <span>Homework</span>
        </div>
        <div className="ks-body" style={body}>
          <div style={lecture}>
            <p>
              <b>Lecture, 02.04 at 19:30</b>
            </p>
            <p>How to run a first briefing with a real client: goals, questions and expectations.</p>
          </div>
          <div style={homework}>
            <p>
              <b>Hi! Your next homework:</b> prepare questions for a briefing with a real client.
            </p>
            <p>
              – Read the brief
              <br />– Write down questions for the client
            </p>
          </div>
        </div>
        <div className="ks-action" style={action}>
          <div className="ks-button" style={pressExtend}>
            <span style={ask}>Extend deadline</span>
            <span className="is-done" style={answer}>
              <Check size={28} strokeWidth={3.25} /> Extended by 24 hours
            </span>
          </div>
        </div>

        <div className="shot-at" style={icon}>
          <Hourglass size={34} strokeWidth={2} />
        </div>
        <div className="shot-at ks-clock" style={timer}>
          <Timer hours="08" className="is-red" style={before} />
          <Timer hours="32" className="is-new" style={after} />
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
