import React from 'react';
import {useCurrentFrame, interpolate, random} from 'remotion';
import {BRAND} from './brand';
const C = BRAND.colors;

// Chalkboard preset: wooden frame, chalk-smudge texture, lines are written on by a right-to-left reveal with chalk dust
export const Board: React.FC<{heading?: string; lines?: string[]; width?: number; height?: number; startAt?: number}> = ({heading, lines = [], width = 1000, height = 640, startAt = 10}) => {
  const f = useCurrentFrame();
  const rows = [heading ? {t: heading, h: true} : null, ...lines.map((t) => ({t, h: false}))].filter(Boolean) as {t: string; h: boolean}[];
  const per = 26; const rowH = Math.min(100, (height - 120) / Math.max(rows.length, 1));
  const enter = interpolate(f, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={{width, height, position: 'relative', opacity: enter, transform: `perspective(1600px) rotateY(${(1 - enter) * -14}deg) translateY(${(1 - enter) * 50}px)`, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.75))'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(135deg, #9a6233, ${C.wood} 50%, #5a3416)`, padding: 22}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 6, background: `radial-gradient(ellipse at 30% 20%, #2c3e36, ${C.board} 55%, ${C.board2})`, boxShadow: 'inset 0 0 60px rgba(0,0,0,0.65)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 80%, rgba(255,255,255,0.05), transparent 40%)'}} />
          <div dir="rtl" style={{position: 'absolute', inset: '30px 44px', display: 'flex', flexDirection: 'column', gap: 10}}>
            {rows.map((r, i) => {
              const p = interpolate(f, [startAt + i * per, startAt + i * per + 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              const dust = p > 0 && p < 1;
              return (
                <div key={i} style={{position: 'relative', fontFamily: 'Vazirmatn', fontWeight: r.h ? 900 : 500, fontSize: r.h ? rowH * 0.72 : rowH * 0.5, lineHeight: 1.25, color: r.h ? '#FFE08A' : '#F4F1E8', textShadow: '0 0 6px rgba(255,255,255,0.25)', clipPath: `inset(0 0 0 ${(1 - p) * 100}%)`, borderBottom: r.h ? '3px dashed rgba(255,224,138,0.55)' : 'none', paddingBottom: r.h ? 8 : 0, marginBottom: r.h ? 10 : 0}}>
                  {!r.h && <span style={{color: C.gold, marginLeft: 14}}>✦</span>}{r.t}
                  {dust && Array.from({length: 7}).map((_, k) => <span key={k} style={{position: 'absolute', left: `${(1 - p) * 100 + 0}%`, top: 10 + random(`d${i}${k}${Math.floor(f / 2)}`) * 40, width: 4, height: 4, borderRadius: '50%', background: '#fff', opacity: 0.6}} />)}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', bottom: -14, left: 40, right: 40, height: 14, background: '#5a3416', borderRadius: 4}} />
    </div>
  );
};
