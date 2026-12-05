import React from 'react';
import {Composition, Still} from 'remotion';
import {LessonVideo, Thumbnail, lessonFrames} from './Lesson';
import {BRAND} from './brand';
import type {Lesson} from './types';
import lesson1 from '../lessons/lesson-01.json';

const total = (l: Lesson) => lessonFrames(l);
export const Root: React.FC = () => (
  <>
    <Composition id="Lesson" component={LessonVideo} width={BRAND.w} height={BRAND.h} fps={BRAND.fps}
      durationInFrames={total(lesson1 as Lesson)} defaultProps={{lesson: lesson1 as Lesson}}
      calculateMetadata={({props}) => ({durationInFrames: total(props.lesson)})} />
    <Composition id="Short" component={LessonVideo} width={1080} height={1920} fps={BRAND.fps}
      durationInFrames={total(lesson1 as Lesson)} defaultProps={{lesson: lesson1 as Lesson}}
      calculateMetadata={({props}) => ({durationInFrames: total(props.lesson)})} />
    <Still id="Thumb" component={Thumbnail} width={1280} height={720} defaultProps={{lesson: lesson1 as Lesson}} />
  </>
);
