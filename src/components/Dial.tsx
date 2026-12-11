'use client';

import { dialArcs, handAngles, hourAngle, type DialArc } from '@/lib/dial';
import { dayPlan, type Segment } from '@/lib/schedule';
import { lyceumMoment } from '@/lib/time';
import { useLive } from './LiveProvider';
import s from './Dial.module.css';

const C = 300;
const RING_IN = 168;
const RING_OUT = 202;
/** Small gap between neighbouring periods on the ring, in seconds of clock time. */
const INSET = 36;

const point = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(C + r * Math.sin(a)).toFixed(2)} ${(C - r * Math.cos(a)).toFixed(2)}`;
};

function arcPath(start: number, end: number): string {
  const a1 = hourAngle(start);
  const span = ((end - start) / 3600) * 30;
  const a2 = a1 + span;
  const large = span > 180 ? 1 : 0;
  return `M${point(RING_OUT, a1)}A${RING_OUT} ${RING_OUT} 0 ${large} 1 ${point(RING_OUT, a2)}L${point(RING_IN, a2)}A${RING_IN} ${RING_IN} 0 ${large} 0 ${point(RING_IN, a1)}Z`;
}

const FILL: Record<DialArc['kind'], { on: string; past: string }> = {
  registration: { on: 'var(--lesson)', past: 'var(--past)' },
  lesson: { on: 'var(--lesson)', past: 'var(--past)' },
  lunch: { on: 'var(--lunch)', past: 'var(--lunch-past)' },
  etude: { on: 'var(--etude)', past: 'var(--etude-past)' },
};

function Ring({ plan, seconds }: { plan: Segment[]; seconds: number }) {
  return (
    <g>
      {dialArcs(plan, seconds).map((arc) => {
        const start = arc.state === 'left' ? arc.start : arc.start + INSET;
        const end = arc.state === 'elapsed' ? arc.end : arc.end - INSET;
        if (end <= start) return null;
        const fill = arc.state === 'left' ? 'var(--hand)' : arc.state === 'future' ? FILL[arc.kind].on : FILL[arc.kind].past;
        return <path key={`${arc.start}-${arc.state}`} d={arcPath(start, end)} fill={fill} />;
      })}
    </g>
  );
}

function Hand({ angle, length, tail, width, color }: { angle: number; length: number; tail: number; width: number; color: string }) {
  return (
    <line
      x1={C}
      y1={C + tail}
      x2={C}
      y2={C - length}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      transform={`rotate(${angle.toFixed(3)} ${C} ${C})`}
    />
  );
}

const TICKS = Array.from({ length: 60 }, (_, i) => i);
const NUMERALS = Array.from({ length: 12 }, (_, i) => i + 1);

/** Classroom wall clock: real hands, with today's lessons painted on the face. */
export function Dial() {
  const { now, status, data, shift } = useLive();
  const moment = now === null ? null : lyceumMoment(now);
  const plan = !status || status.type === 'off' ? [] : status.type === 'segment' ? status.plan : dayPlan(status.date, data, shift);
  const hands = moment && handAngles(moment.seconds);

  return (
    <div className={s.clock}>
      <svg viewBox="0 0 600 600" className={s.face} aria-hidden="true">
        {TICKS.map((i) => {
          const big = i % 5 === 0;
          return (
            <line
              key={i}
              x1={C}
              y1={C - (big ? 262 : 270)}
              x2={C}
              y2={C - 282}
              stroke="var(--ink)"
              strokeWidth={big ? 5 : 2}
              transform={`rotate(${i * 6} ${C} ${C})`}
            />
          );
        })}
        {NUMERALS.map((h) => {
          const a = (h * 30 * Math.PI) / 180;
          return (
            <text key={h} x={C + 232 * Math.sin(a)} y={C - 232 * Math.cos(a) + 12} className={s.numeral}>
              {h}
            </text>
          );
        })}
        {moment && hands && (
          <>
            <Ring plan={plan} seconds={moment.seconds} />
            <Hand angle={hands.hour} length={140} tail={22} width={14} color="var(--ink)" />
            <Hand angle={hands.minute} length={214} tail={26} width={9} color="var(--ink)" />
            <Hand angle={hands.second} length={236} tail={48} width={3} color="var(--hand)" />
            <circle cx={C} cy={C} r={11} fill="var(--hand)" />
            <circle cx={C} cy={C} r={4} fill="#fff" />
          </>
        )}
      </svg>
    </div>
  );
}
