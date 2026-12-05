import React from 'react';
import {spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {BRAND} from './brand';
const C = BRAND.colors;

// Word-by-word spring typography (RTL)
export const Words: React.FC<{text: string; size?: number; font?: 'display' | 'body'; color?: string; delay?: number; stagger?: number; hlLast?: boolean}> = ({text, size = 90, font = 'display', color = C.ink, delay = 0, stagger = 4, hlLast}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const ws = text.split(' ');
  return (
    <div dir="rtl" style={{display: 'flex', flexWrap: 'wrap', gap: size * 0.25, justifyContent: 'center', fontFamily: font === 'display' ? 'Lalezar' : 'Vazirmatn', fontWeight: font === 'display' ? 400 : 900, fontSize: size, color, lineHeight: 1.3}}>
      {ws.map((w, i) => {
        const s = spring({frame: frame - delay - i * stagger, fps, config: {damping: 12, stiffness: 120}});
        return <span key={i} style={{display: 'inline-block', opacity: s, transform: `translateY(${(1 - s) * 50}px) scale(${0.7 + 0.3 * s})`, color: hlLast && i === ws.length - 1 ? C.amber : color}}>{w}</span>;
      })}
    </div>
  );
};

export const Caption: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [10, 24], [0, 1], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'});
  return (
    <div dir="rtl" style={{position: 'absolute', bottom: 56, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{background: C.ink, color: C.white, fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 46, padding: '14px 44px', borderRadius: 24, borderBottom: `8px solid ${C.amber}`, maxWidth: 1500, textAlign: 'center'}}>{text}</div>
    </div>
  );
};

export const Logo: React.FC = () => (
  <div style={{position: 'absolute', top: 36, left: 48, fontFamily: 'Lalezar', fontSize: 44, color: C.ink, letterSpacing: 1}}>
    <span>Pianova</span><span style={{color: C.amber}}>.</span>
  </div>
);
