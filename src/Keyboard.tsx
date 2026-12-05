import React from 'react';
import {useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {BRAND} from './brand';
const C = BRAND.colors;
const W = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
export const FA: Record<string, string> = {C: 'دو', D: 'ر', E: 'می', F: 'فا', G: 'سل', A: 'لا', B: 'سی'};
const BLACK_AFTER = ['C', 'D', 'F', 'G', 'A'];

// Premium keyboard. `sequence` lights notes one after another (like a played arpeggio) with key-press motion + Persian note pills.
export const Keyboard: React.FC<{octaves?: number; startOctave?: number; sequence?: string[]; stepFrames?: number; width?: number; startAt?: number}> = ({octaves = 3, startOctave = 2, sequence = [], stepFrames = 24, width = 1500, startAt = 20}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const n = octaves * 7, kw = width / n, kh = kw * 4.6;
  const appear = spring({frame: f, fps, config: {damping: 16}});
  const idx = (id: string) => sequence.findIndex((x) => x.split('+').includes(id));
  const state = (id: string) => {
    const i = idx(id); if (i < 0) return {on: false, age: 0};
    const t = f - startAt - i * stepFrames; return {on: t >= 0, age: t};
  };
  const pill = (id: string, x: number, label: string) => {
    const {on, age} = state(id); if (!on) return null;
    const a = spring({frame: age, fps, config: {damping: 9, stiffness: 160}});
    return <g key={'p' + id} transform={`translate(${x}, ${-30 - a * 20})`} opacity={Math.min(1, a)}>
      <rect x={-46} y={-30} width={92} height={56} rx={28} fill={C.gold} />
      <text x={0} y={10} textAnchor="middle" fontFamily="Vazirmatn" fontWeight={900} fontSize={36} fill={C.ink}>{label}</text></g>;
  };
  const whites: React.ReactNode[] = [], blacks: React.ReactNode[] = [], pills: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const nm = W[i % 7], oct = startOctave + Math.floor(i / 7), id = `${nm}${oct}`;
    const {on, age} = state(id); const press = on ? Math.min(1, age / 4) * 10 : 0; const glow = on ? Math.max(0.35, 1 - age / 60) : 0;
    whites.push(<g key={id} transform={`translate(0, ${press})`}>
      <rect x={i * kw + 2} y={0} width={kw - 4} height={kh} rx={10} fill={on ? C.gold : C.cream} stroke="#2a2a2e" strokeWidth={3} />
      {on && <rect x={i * kw + 2} y={0} width={kw - 4} height={kh} rx={10} fill="#fff" opacity={glow * 0.4} />}
    </g>);
    if (nm === 'C') whites.push(<text key={'c' + id} x={i * kw + kw / 2} y={kh - 18} textAnchor="middle" fontFamily="Vazirmatn" fontWeight={700} fontSize={kw * 0.3} fill={C.gray}>C{oct}</text>);
    pills.push(pill(id, i * kw + kw / 2, FA[nm]));
    if (BLACK_AFTER.includes(nm) && i < n - 1) {
      blacks.push(<rect key={id + '#'} x={(i + 1) * kw - kw * 0.3} y={0} width={kw * 0.6} height={kh * 0.62} rx={8} fill="url(#bk)" stroke="#000" strokeWidth={2} />);
    }
  }
  return (
    <svg viewBox={`-20 -120 ${width + 40} ${kh + 140}`} width={width} height={kh + 140} style={{opacity: appear, transform: `translateY(${(1 - appear) * 60}px)`, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7))'}}>
      <defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a40" /><stop offset="0.15" stopColor="#141417" /><stop offset="1" stopColor="#000" /></linearGradient></defs>
      <rect x={-12} y={-14} width={width + 24} height={22} rx={8} fill="#0d0d10" />
      {whites}{blacks}{pills}
    </svg>
  );
};
