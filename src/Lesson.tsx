import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring} from 'remotion';
import {TransitionSeries, linearTiming, springTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {flip} from '@remotion/transitions/flip';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import './fonts';
import {BRAND} from './brand';
import {Pianova} from './Pianova';
import {Keyboard} from './Keyboard';
import {Board} from './Board';
import {Words, Caption, Brand, goldText} from './Typo';
import {Stage, Push, Sweep, useLayout} from './fx';
import type {Lesson, Scene, Trans} from './types';
const C = BRAND.colors;

// ---------- PRESETS (fixed branded templates) ----------
const TitlePreset: React.FC<{s: Scene; lesson: Lesson}> = ({s, lesson}) => {
  const {portrait} = useLayout(); const f = useCurrentFrame();
  return (
    <Stage glowX={portrait ? 50 : 25}><Push><Sweep />
      <AbsoluteFill style={{flexDirection: portrait ? 'column-reverse' : 'row-reverse', alignItems: 'center', justifyContent: 'space-around', padding: portrait ? '120px 40px 160px' : 80}}>
        <div style={{width: portrait ? 980 : 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <div dir="rtl" style={{fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: portrait ? 44 : 40, color: C.gold, opacity: interpolate(f, [4, 20], [0, 1], {extrapolateRight: 'clamp'})}}>{lesson.series} · درس {lesson.number.toLocaleString('fa-IR')}</div>
          <Words text={s.heading ?? lesson.title} size={portrait ? 130 : 135} />
          {lesson.subtitle && <Words text={lesson.subtitle} size={portrait ? 46 : 46} font="body" gold="none" delay={30} stagger={3} color="#cfc8ba" />}
        </div>
        <Pianova pose="wave" height={portrait ? 800 : 880} from="left" delay={4} />
      </AbsoluteFill>
      <Brand />
    </Push></Stage>
  );
};

// the fixed "Pianova beside the blackboard" teaching preset
const BoardPreset: React.FC<{s: Scene}> = ({s}) => {
  const {portrait, width, height} = useLayout();
  return (
    <Stage glowX={portrait ? 50 : 22}><Push amount={0.04}>
      <AbsoluteFill style={{flexDirection: portrait ? 'column' : 'row', alignItems: portrait ? 'center' : 'flex-end', justifyContent: portrait ? 'flex-start' : 'space-around', padding: portrait ? '140px 30px 0' : '110px 60px 40px', gap: portrait ? 30 : 0}}>
        {portrait ? (<>
          <Board heading={s.heading} lines={s.lines} width={width - 60} height={760} />
          <div style={{marginTop: 10}}><Pianova pose={s.pose ?? 'teach'} height={880} from="bottom" delay={6} /></div>
        </>) : (<>
          <Pianova pose={s.pose ?? 'teach'} height={760} from="left" delay={6} />
          <div style={{marginBottom: 150}}><Board heading={s.heading} lines={s.lines} width={1130} height={640} /></div>
        </>)}
      </AbsoluteFill>
      <Brand />
    </Push></Stage>
  );
};

const KeysPreset: React.FC<{s: Scene}> = ({s}) => {
  const {portrait, width} = useLayout();
  const kw = portrait ? width - 60 : 1560;
  return (
    <Stage glowX={50}><Push amount={0.05}>
      <AbsoluteFill style={{alignItems: 'center'}}>
        <div style={{marginTop: portrait ? 150 : 70}}><Words text={s.heading ?? ''} size={portrait ? 100 : 86} /></div>
        {portrait ? (
          <div style={{position: 'absolute', bottom: 330}}><Keyboard octaves={2} startOctave={s.startOctave ?? 2} sequence={s.sequence} width={kw} /></div>
        ) : (
          <div style={{position: 'absolute', bottom: 150, right: 60}}><Keyboard octaves={s.octaves ?? 3} startOctave={s.startOctave ?? 2} sequence={s.sequence} width={kw - 360} /></div>
        )}
        <div style={{position: 'absolute', bottom: portrait ? 700 : 130, left: 40}}><Pianova pose={s.pose ?? 'present'} height={portrait ? 520 : 640} from="left" delay={4} /></div>
      </AbsoluteFill>
      <Brand />
    </Push></Stage>
  );
};

const QuotePreset: React.FC<{s: Scene}> = ({s}) => {
  const {portrait} = useLayout();
  return (
    <Stage glowX={50}><Push><Sweep at={6} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', padding: portrait ? '200px 60px' : '130px 100px', gap: 24}}>
        <div style={{fontFamily: 'Lalezar', fontSize: 150, lineHeight: 0.8, color: C.gold, opacity: 0.85}}>«</div>
        <Words text={s.heading ?? ''} size={portrait ? 96 : 100} maxWidth={portrait ? 960 : 1500} />
        {(s.lines ?? []).map((l, i) => <Words key={i} text={l} size={44} font="body" gold="none" color="#cfc8ba" delay={30 + i * 10} stagger={2} maxWidth={1300} />)}
        <div style={{position: 'absolute', bottom: portrait ? 200 : 30, right: portrait ? undefined : 120}}><Pianova pose={s.pose ?? 'think'} height={portrait ? 560 : 520} delay={12} /></div>
      </AbsoluteFill>
      <Brand />
    </Push></Stage>
  );
};

const OutroPreset: React.FC<{s: Scene}> = ({s}) => {
  const {portrait} = useLayout(); const f = useCurrentFrame();
  return (
    <Stage glowX={50}><Push><Sweep at={20} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 10}}>
        <Words text={s.heading ?? 'ببینمت در درس بعد'} size={portrait ? 120 : 130} maxWidth={portrait ? 980 : 1700} />
        <Pianova pose="cheer" height={portrait ? 800 : 640} delay={8} />
        <div dir="ltr" style={{position: 'absolute', bottom: portrait ? 200 : 50, fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 40, color: C.cream, letterSpacing: 1, opacity: interpolate(f, [30, 50], [0, 1], {extrapolateRight: 'clamp'})}}>{BRAND.handle} · <span style={goldText}>ONE HAND, ONE DREAM</span></div>
      </AbsoluteFill>
    </Push></Stage>
  );
};

const SceneView: React.FC<{s: Scene; lesson: Lesson}> = ({s, lesson}) => (
  <AbsoluteFill>
    {s.type === 'title' && <TitlePreset s={s} lesson={lesson} />}
    {s.type === 'board' && <BoardPreset s={s} />}
    {s.type === 'keys' && <KeysPreset s={s} />}
    {s.type === 'quote' && <QuotePreset s={s} />}
    {s.type === 'outro' && <OutroPreset s={s} />}
    {s.caption && s.type !== 'outro' && <Caption text={s.caption} />}
  </AbsoluteFill>
);

const pres = (t: Trans | undefined, w: number, h: number) => {
  switch (t) {
    case 'slide': return slide({direction: 'from-left'});
    case 'wipe': return wipe({direction: 'from-right'});
    case 'flip': return flip({direction: 'from-right'});
    case 'clock': return clockWipe({width: w, height: h});
    default: return fade();
  }
};
export const lessonFrames = (l: Lesson) => l.scenes.reduce((a, s) => a + Math.round(s.seconds * BRAND.fps), 0) - (l.scenes.length - 1) * BRAND.transition;

export const LessonVideo: React.FC<{lesson: Lesson}> = ({lesson}) => {
  const {width, height} = useVideoConfig();
  const els: React.ReactNode[] = [];
  lesson.scenes.forEach((s, i) => {
    if (i > 0) els.push(<TransitionSeries.Transition key={`t${i}`} presentation={pres(lesson.scenes[i - 1].transition, width, height) as any} timing={springTiming({durationInFrames: BRAND.transition, config: {damping: 200}})} />);
    els.push(<TransitionSeries.Sequence key={`s${i}`} durationInFrames={Math.round(s.seconds * BRAND.fps)}><SceneView s={s} lesson={lesson} /></TransitionSeries.Sequence>);
  });
  return <AbsoluteFill style={{background: C.bg}}><TransitionSeries>{els}</TransitionSeries></AbsoluteFill>;
};

export const Thumbnail: React.FC<{lesson: Lesson}> = ({lesson}) => (
  <Sequence from={-70}><Stage glowX={25}>
    <AbsoluteFill style={{flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-around', padding: 40}}>
      <div style={{width: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <div dir="rtl" style={{fontFamily: 'Lalezar', fontSize: 58, color: C.cream}}>تنها آموزش <span style={goldText}>یک‌دستی</span> پیانو</div>
        <Words text={lesson.title} size={118} stagger={0} />
        <div dir="rtl" style={{fontFamily: 'Vazirmatn', fontWeight: 700, fontSize: 34, color: C.gold}}>{BRAND.by}</div>
      </div>
      <Pianova pose="teach" height={680} talking={false} delay={0} />
    </AbsoluteFill>
  </Stage></Sequence>
);
