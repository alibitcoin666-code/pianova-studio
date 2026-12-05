import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, random} from 'remotion';
import {BRAND} from './brand';
const C = BRAND.colors;

export const useLayout = () => {const {width, height} = useVideoConfig(); return {portrait: height > width, width, height};};

// Cinematic background: dark gradient + animated gold glow + rising sparkles + vignette + grain
export const Stage: React.FC<{children?: React.ReactNode; glowX?: number}> = ({children, glowX = 30}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  const drift = Math.sin(f / 60) * 6;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${glowX + drift}% 62%, rgba(245,184,61,0.28), rgba(245,184,61,0.05) 40%, transparent 70%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 80% 10%, rgba(255,255,255,0.06), transparent 50%)`}} />
      {Array.from({length: 38}).map((_, i) => {
        const x = random(`x${i}`) * width, sp = 0.4 + random(`s${i}`) * 1.2, sz = 3 + random(`z${i}`) * 7;
        const y = height - ((f * sp * 1.6 + random(`y${i}`) * height * 1.4) % (height * 1.2));
        const tw = 0.3 + 0.7 * Math.abs(Math.sin(f / 20 + i));
        return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 40 + i) * 20, top: y, width: sz, height: sz, borderRadius: '50%', background: C.gold, opacity: tw * 0.55, boxShadow: `0 0 ${sz * 3}px ${C.gold}`}} />;
      })}
      {/* floor */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: height * 0.22, background: 'linear-gradient(to top, rgba(245,184,61,0.14), transparent)'}} />
      {children}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65))', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

// slow cinematic push-in
export const Push: React.FC<{children: React.ReactNode; amount?: number}> = ({children, amount = 0.06}) => {
  const f = useCurrentFrame(); const {durationInFrames} = useVideoConfig();
  const s = 1 + amount * (f / durationInFrames);
  return <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

// light sweep across the frame (used on titles)
export const Sweep: React.FC<{at?: number}> = ({at = 12}) => {
  const f = useCurrentFrame(); const {width} = useVideoConfig();
  const x = interpolate(f, [at, at + 28], [-width * 0.4, width * 1.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}><div style={{position: 'absolute', top: -200, bottom: -200, left: x, width: 220, background: 'linear-gradient(90deg, transparent, rgba(255,230,160,0.55), transparent)', transform: 'skewX(-18deg)', filter: 'blur(8px)'}} /></AbsoluteFill>;
};
