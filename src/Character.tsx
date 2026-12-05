import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {BRAND} from './brand';

export type Pose = 'idle' | 'point' | 'wave' | 'cheer' | 'think' | 'present';
const C = BRAND.colors;

// Hand target positions (local 400x600 space) per pose
const poses = (pose: Pose, t: number): {l: [number, number]; r: [number, number]} => {
  const s = Math.sin(t * 0.25);
  switch (pose) {
    case 'point': return {l: [95, 345], r: [372, 215 + s * 4]};
    case 'wave': return {l: [95, 345], r: [335 + s * 14, 95 + Math.abs(s) * 10]};
    case 'cheer': return {l: [70 - s * 6, 90 + s * 8], r: [330 + s * 6, 90 - s * 8]};
    case 'think': return {l: [95, 345], r: [225, 235]};
    case 'present': return {l: [60, 250], r: [345, 250 + s * 5]};
    default: return {l: [95, 345 + s * 3], r: [305, 345 - s * 3]};
  }
};

const Arm: React.FC<{from: [number, number]; to: [number, number]; sag: number; finger?: boolean}> = ({from, to, sag, finger}) => {
  const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2 + sag;
  return (
    <g>
      <path d={`M${from[0]},${from[1]} Q${mx},${my} ${to[0]},${to[1]}`} stroke={C.ink} strokeWidth={15} strokeLinecap="round" fill="none" />
      <circle cx={to[0]} cy={to[1]} r={24} fill={C.white} stroke={C.ink} strokeWidth={5} />
      {finger && <rect x={to[0] + 8} y={to[1] - 8} width={34} height={15} rx={7.5} fill={C.white} stroke={C.ink} strokeWidth={4} />}
    </g>
  );
};

export const Character: React.FC<{pose?: Pose; talking?: boolean; scale?: number; style?: React.CSSProperties}> = ({pose = 'idle', talking = false, scale = 1, style}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.14) * 6;
  const {l, r} = poses(pose, frame);
  const mouth = talking ? 4 + Math.abs(Math.sin(frame * 0.7)) * 16 : 6;
  const blink = frame % 90 > 85;
  return (
    <svg viewBox="0 0 400 620" width={400 * scale} height={620 * scale} style={style}>
      <ellipse cx={200} cy={600} rx={120} ry={12} fill="#000" opacity={0.12} />
      <g transform={`translate(0,${bob})`}>
        {/* legs */}
        <path d="M172,300 Q168,420 150,540" stroke={C.ink} strokeWidth={15} strokeLinecap="round" fill="none" />
        <path d="M228,300 Q232,420 252,540" stroke={C.ink} strokeWidth={15} strokeLinecap="round" fill="none" />
        {[[128, 150], [232, 262]].map(([x1], i) => (
          <g key={i}>
            <path d={`M${x1 - 8},548 Q${x1 + 20},520 ${x1 + 62},548 L${x1 + 66},572 Q${x1 + 30},590 ${x1 - 12},574 Z`} fill={C.white} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M${x1 - 8},566 L${x1 + 64},566`} stroke={C.ink} strokeWidth={7} />
          </g>
        ))}
        {/* arms */}
        <Arm from={[128, 215]} to={l} sag={30} />
        <Arm from={[272, 215]} to={r} sag={30} finger={pose === 'point'} />
        {/* head: rounded piano-key shape */}
        <path d="M95,60 Q95,28 130,34 L290,70 Q335,86 325,140 L300,250 Q292,300 245,300 L125,300 Q95,300 95,265 Z" fill={C.white} stroke={C.ink} strokeWidth={14} strokeLinejoin="round" />
        {/* black keys */}
        <rect x={125} y={48} width={44} height={115} rx={9} fill={C.ink} />
        <rect x={200} y={62} width={44} height={115} rx={9} fill={C.ink} />
        <path d="M184,175 L184,290 M255,185 L250,285" stroke={C.gray} strokeWidth={3} />
        {/* eyes on black keys */}
        {blink ? (<><path d="M135,118 h24" stroke={C.white} strokeWidth={5} /><path d="M210,128 h24" stroke={C.white} strokeWidth={5} /></>) : (<>
          <ellipse cx={147} cy={118} rx={9} ry={14} fill={C.white} /><ellipse cx={222} cy={128} rx={9} ry={14} fill={C.white} />
          <circle cx={149} cy={120} r={5} fill={C.ink} /><circle cx={224} cy={130} r={5} fill={C.ink} /></>)}
        {/* mouth */}
        <path d={`M185,222 Q220,${222 + mouth * 2} 262,215 Q235,${232 + mouth} 185,222 Z`} fill="#E0455C" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
        {/* brand amber accent */}
        <circle cx={300} cy={110} r={7} fill={C.amber} />
      </g>
    </svg>
  );
};
