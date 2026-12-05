import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {BRAND} from './brand';
const C = BRAND.colors;
export const WHITE = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
export const FA: Record<string, string> = {C: 'دو', D: 'ر', E: 'می', F: 'فا', G: 'سل', A: 'لا', B: 'سی'};
const BLACK_AFTER = ['C', 'D', 'F', 'G', 'A'];

// highlight: list of white-key names like "C4" or black like "C#4"
export const Keyboard: React.FC<{octaves?: number; startOctave?: number; highlight?: string[]; labels?: boolean; width?: number; blackOnly?: boolean; appearAt?: number}> = ({octaves = 2, startOctave = 3, highlight = [], labels = true, width = 1500, appearAt = 0}) => {
  const frame = useCurrentFrame();
  const n = octaves * 7, kw = width / n, kh = kw * 4.4;
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.25);
  const appear = interpolate(frame - appearAt, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const keys: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const nm = WHITE[i % 7], oct = startOctave + Math.floor(i / 7), id = `${nm}${oct}`, hl = highlight.includes(id);
    keys.push(
      <g key={id}>
        <rect x={i * kw + 2} y={0} width={kw - 4} height={kh} rx={12} fill={hl ? C.amber : C.white} stroke={C.ink} strokeWidth={4} opacity={hl ? pulse * 0.5 + 0.5 : 1} />
        {labels && <text x={i * kw + kw / 2} y={kh - 26} textAnchor="middle" fontFamily="Vazirmatn" fontWeight={700} fontSize={kw * 0.36} fill={hl ? C.white : C.gray}>{hl ? FA[nm] : ''}</text>}
      </g>
    );
  }
  const blacks: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const nm = WHITE[i % 7];
    if (!BLACK_AFTER.includes(nm) || i === n - 1) continue;
    const oct = startOctave + Math.floor(i / 7), id = `${nm}#${oct}`, hl = highlight.includes(id);
    blacks.push(<rect key={id} x={(i + 1) * kw - kw * 0.3} y={0} width={kw * 0.6} height={kh * 0.62} rx={9} fill={hl ? C.amber : C.ink} />);
  }
  return (
    <svg viewBox={`0 0 ${width} ${kh}`} width={width} height={kh} style={{opacity: appear, transform: `translateY(${(1 - appear) * 40}px)`}}>
      {keys}{blacks}
    </svg>
  );
};
