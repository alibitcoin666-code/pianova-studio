import React from 'react';
import {spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {BRAND} from './brand';
const C = BRAND.colors;
const goldText: React.CSSProperties = {background: `linear-gradient(180deg, #FFE08A, ${C.gold} 45%, ${C.gold2})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 4px 18px rgba(245,184,61,0.45))'};

// Kinetic typography: words spring in with blur + overshoot; last word is gold (or those after `*`)
export const Words: React.FC<{text: string; size?: number; delay?: number; stagger?: number; color?: string; gold?: 'last' | 'none'; font?: 'display' | 'body'; maxWidth?: number}> = ({text, size = 100, delay = 0, stagger = 5, color = C.cream, gold = 'last', font = 'display', maxWidth}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const ws = text.split(' ');
  return (
    <div dir="rtl" style={{display: 'flex', flexWrap: 'wrap', gap: `0 ${size * 0.22}px`, justifyContent: 'center', maxWidth, fontFamily: font === 'display' ? 'Lalezar' : 'Vazirmatn', fontWeight: font === 'display' ? 400 : 900, fontSize: size, lineHeight: 1.35, color}}>
      {ws.map((w, i) => {
        const s = spring({frame: f - delay - i * stagger, fps, config: {damping: 10, stiffness: 140}});
        const isGold = gold === 'last' && i === ws.length - 1;
        return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, s * 1.6), filter: `blur(${(1 - Math.min(1, s)) * 14}px)`, transform: `translateY(${(1 - s) * 70}px) scale(${0.6 + 0.4 * s}) rotate(${(1 - s) * -4}deg)`, ...(isGold ? goldText : {})}}>{w}</span>;
      })}
    </div>
  );
};

export const Caption: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame(); const {fps, height, width} = useVideoConfig();
  const s = spring({frame: f - 14, fps, config: {damping: 14}});
  const p = height > width;
  return (
    <div dir="rtl" style={{position: 'absolute', bottom: p ? 150 : 50, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: s, transform: `translateY(${(1 - s) * 40}px)`}}>
      <div style={{background: 'rgba(10,10,12,0.78)', backdropFilter: 'blur(10px)', border: `2px solid ${C.gold}`, color: C.cream, fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: p ? 54 : 44, padding: '14px 44px', borderRadius: 22, maxWidth: p ? 980 : 1500, textAlign: 'center', boxShadow: `0 0 40px rgba(245,184,61,0.25)`}}>{text}</div>
    </div>
  );
};

export const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 36, left: 50, fontFamily: 'Lalezar', fontSize: 46, letterSpacing: 4, ...goldText}}>PIANOVA</div>
);
export {goldText};
