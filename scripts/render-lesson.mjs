// node scripts/render-lesson.mjs lessons/lesson-02.json  -> out/<name>.mp4 + thumbnail (YouTube: 1080p30 H.264 yuv420p, silent)
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs'; import path from 'path';
const file = process.argv[2] || 'lessons/lesson-01.json';
const lesson = JSON.parse(fs.readFileSync(file, 'utf8')); const name = path.basename(file, '.json');
fs.mkdirSync('out', {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comp = await selectComposition({serveUrl, id: 'Lesson', inputProps: {lesson}});
await renderMedia({composition: comp, serveUrl, codec: 'h264', pixelFormat: 'yuv420p', crf: 18, outputLocation: `out/${name}.mp4`, inputProps: {lesson}, muted: true, concurrency: 2});
if (process.argv[3] === 'short' || process.env.SHORT) {
  const sc = await selectComposition({serveUrl, id: 'Short', inputProps: {lesson}});
  await renderMedia({composition: sc, serveUrl, codec: 'h264', pixelFormat: 'yuv420p', crf: 20, outputLocation: `out/${name}-short.mp4`, inputProps: {lesson}, muted: true, concurrency: 2});
}
const th = await selectComposition({serveUrl, id: 'Thumb', inputProps: {lesson}});
await renderStill({composition: th, serveUrl,  output: `out/${name}-thumb.png`, inputProps: {lesson}});
console.log('done', name);
