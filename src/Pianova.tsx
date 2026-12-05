import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import type {Pose} from './types';
import {BRAND} from './brand';

const ASPECT: Record<Pose, number> = {teach: 1229 / 1280, present: 1223 / 1286, cheer: 1233 / 1276, think: 1024 / 1536, wave: 1122 / 1402};

// The official 3D PIANOVA, animated as a 2.5D puppet: entrance spring, breathing, float, talking bounce, glow + floor shadow
export const Pianova: React.FC<{pose?: Pose; height?: number; talking?: boolean; from?: 'left' | 'right' | 'bottom'; delay?: number; flip?: boolean}> = ({pose = 'present', height = 800, talking = true, from = 'bottom', delay = 0, flip = false}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 11, stiffness: 90, mass: 0.9}});
  const w = height * ASPECT[pose];
  const breathe = 1 + Math.sin(f / 14) * 0.012;
  const talk = talking ? Math.abs(Math.sin(f * 0.55)) * 0.018 : 0;
  const float = Math.sin(f / 22) * 8;
  const off = (1 - s) * (from === 'left' ? -500 : from === 'right' ? 500 : 0);
  const offY = from === 'bottom' ? (1 - s) * 600 : 0;
  const rot = Math.sin(f / 30) * 1.2 + (1 - s) * (from === 'left' ? -8 : from === 'right' ? 8 : 0);
  const cheerHop = pose === 'cheer' ? -Math.abs(Math.sin(f / 7)) * 40 : 0;
  return (
    <div style={{position: 'relative', width: w, height, transform: `translate(${off}px, ${offY}px)`}}>
      <div style={{position: 'absolute', left: '15%', right: '15%', bottom: -6, height: 34, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.75), transparent 70%)', transform: `scale(${1 - (float + cheerHop) / -400})`}} />
      <div style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 0 40px rgba(245,184,61,0.35))', transformOrigin: '50% 100%', transform: `translateY(${float + cheerHop}px) rotate(${rot}deg) scale(${(flip ? -1 : 1) * (breathe + talk)}, ${breathe - talk})`}}>
        <Img src={staticFile(`char/${pose}.png`)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
    </div>
  );
};
