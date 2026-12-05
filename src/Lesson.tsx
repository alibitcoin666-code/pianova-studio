import React from 'react';
import {AbsoluteFill, Series, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import './fonts';
import {BRAND} from './brand';
import {Character} from './Character';
import {Keyboard} from './Keyboard';
import {Words, Caption, Logo} from './Typo';
import type {Lesson, Scene} from './types';
const C = BRAND.colors;

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(135deg, ${C.bg}, ${C.bg2})`}}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: `${(i * 19 + 7) % 100}%`, top: `${((i * 37 + f * 0.12) % 120) - 10}%`, fontSize: 60 + i * 8, color: C.amber, opacity: 0.12, fontFamily: 'serif'}}>{i % 2 ? '♪' : '♫'}</div>
      ))}
      <Logo />
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{s: Scene; lesson: Lesson}> = ({s, lesson}) => {
  const f = useCurrentFrame(); const {fps, durationInFrames} = useVideoConfig();
  const fade = interpolate(f, [0, 8, durationInFrames - 8, durationInFrames], [0, 1, 1, 0]);
  const pose = s.pose ?? (s.type === 'intro' ? 'wave' : s.type === 'outro' ? 'cheer' : s.type === 'keys' ? 'point' : 'present');
  const enter = spring({frame: f, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{opacity: fade}}>
      <Bg />
      {s.type === 'intro' && (
        <AbsoluteFill style={{flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-around', padding: 100}}>
          <div style={{width: 1000}}>
            <div dir="rtl" style={{fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 44, color: C.amber, textAlign: 'center', marginBottom: 10}}>{lesson.series} · درس {lesson.number.toLocaleString('fa-IR')}</div>
            <Words text={lesson.title} size={130} hlLast />
            {lesson.subtitle && <div style={{marginTop: 24}}><Words text={lesson.subtitle} size={48} font="body" delay={30} stagger={3} color="#444" /></div>}
          </div>
          <div style={{transform: `scale(${0.6 + 0.4 * enter})`}}><Character pose={pose} talking scale={1.25} /></div>
        </AbsoluteFill>
      )}
      {s.type === 'text' && (
        <AbsoluteFill style={{flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-around', padding: 100}}>
          <div style={{width: 1100}}>
            <Words text={s.heading ?? ''} size={96} hlLast />
            <div dir="rtl" style={{marginTop: 40, display: 'flex', flexDirection: 'column', gap: 22}}>
              {(s.bullets ?? []).map((b, i) => {
                const p = spring({frame: f - 25 - i * 22, fps, config: {damping: 14}});
                return <div key={i} style={{opacity: p, transform: `translateX(${(1 - p) * 120}px)`, fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 52, color: C.ink, display: 'flex', gap: 20, alignItems: 'center'}}><span style={{width: 22, height: 22, borderRadius: 11, background: C.amber, flex: 'none'}} />{b}</div>;
              })}
            </div>
          </div>
          <Character pose={pose} talking scale={1.1} />
        </AbsoluteFill>
      )}
      {s.type === 'keys' && (
        <AbsoluteFill style={{alignItems: 'center'}}>
          <div style={{marginTop: 90}}><Words text={s.heading ?? ''} size={84} hlLast /></div>
          <div style={{position: 'absolute', bottom: 190, left: 100}}><Character pose={pose} talking scale={0.8} /></div>
          <div style={{position: 'absolute', bottom: 190, right: 90}}><Keyboard octaves={s.octaves ?? 2} highlight={s.highlight} width={1240} appearAt={10} /></div>
        </AbsoluteFill>
      )}
      {s.type === 'outro' && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <Words text={s.heading ?? 'ببینمت در درس بعدی'} size={120} hlLast />
          <div style={{marginTop: 20}}><Character pose={pose} talking scale={0.95} /></div>
          <div dir="ltr" style={{position: 'absolute', bottom: 60, fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 40, color: C.ink}}>{BRAND.handle} · ONE HAND, ONE DREAM</div>
        </AbsoluteFill>
      )}
      {s.caption && s.type !== 'outro' && <Caption text={s.caption} />}
    </AbsoluteFill>
  );
};

export const LessonVideo: React.FC<{lesson: Lesson}> = ({lesson}) => (
  <AbsoluteFill style={{background: C.bg}}>
    <Series>
      {lesson.scenes.map((s, i) => (
        <Series.Sequence key={i} durationInFrames={Math.round(s.seconds * BRAND.fps)}>
          <SceneView s={s} lesson={lesson} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

export const Thumbnail: React.FC<{lesson: Lesson}> = ({lesson}) => (
  <AbsoluteFill style={{background: `linear-gradient(135deg, ${C.ink}, #2a2a2a)`, flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-around', padding: 60}}>
    <div style={{width: 1000}}>
      <div dir="rtl" style={{fontFamily: 'Lalezar', fontSize: 70, color: C.amber, textAlign: 'center'}}>{lesson.series} · درس {lesson.number.toLocaleString('fa-IR')}</div>
      <Words text={lesson.title} size={170} color={C.white} hlLast stagger={0} />
    </div>
    <Character pose="point" talking scale={1.45} />
  </AbsoluteFill>
);
