#!/usr/bin/env node
// PIANOVA one-command pipeline.
// node scripts/make.mjs lessons/lesson-02.json [--draft] [--no-short] [--no-long]
//  1) validate + auto-fit scene durations to narration  2) render 16:9 + 9:16 + thumbnail  3) audio prompts  4) youtube.md
import fs from 'fs'; import path from 'path';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--')) || 'lessons/lesson-01.json';
const draft = args.includes('--draft'), noShort = args.includes('--no-short'), noLong = args.includes('--no-long');
const name = path.basename(file, '.json');
const lesson = JSON.parse(fs.readFileSync(file, 'utf8'));

// ---- validate + autofit
const TYPES = ['title', 'board', 'keys', 'quote', 'outro'], POSES = ['teach', 'present', 'cheer', 'think', 'wave'], TR = ['fade', 'slide', 'wipe', 'flip', 'clock'];
const errs = [];
if (!lesson.title) errs.push('title missing');
if (!Array.isArray(lesson.scenes) || lesson.scenes.length < 3) errs.push('need >= 3 scenes');
lesson.scenes?.forEach((s, i) => {
  const at = `scene ${i + 1}`;
  if (!TYPES.includes(s.type)) errs.push(`${at}: type must be one of ${TYPES}`);
  if (s.pose && !POSES.includes(s.pose)) errs.push(`${at}: pose must be one of ${POSES}`);
  if (s.transition && !TR.includes(s.transition)) errs.push(`${at}: transition must be one of ${TR}`);
  if (!s.narration) errs.push(`${at}: narration missing`);
  if (s.type === 'board' && (s.lines || []).length > 5) errs.push(`${at}: board supports max 5 lines`);
  if (s.type === 'keys') (s.sequence || []).forEach((n) => n.split('+').forEach((x) => { if (!/^[A-G]\d$/.test(x)) errs.push(`${at}: bad note "${x}" (use C3, G2, chord = "C3+E3+G3"; no sharps)`); }));
  const need = Math.ceil(s.narration.split(/\s+/).length / 2.4 + 1.2);
  if (!s.seconds || s.seconds < need) { console.log(`autofit ${at}: ${s.seconds ?? '-'}s -> ${need}s`); s.seconds = need; }
});
if (errs.length) { console.error('INVALID LESSON:\n- ' + errs.join('\n- ')); process.exit(1); }

const out = path.join('out', name); fs.mkdirSync(out, {recursive: true});
fs.writeFileSync(path.join(out, 'lesson.resolved.json'), JSON.stringify(lesson, null, 1));

// ---- audio prompts + youtube.md
const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${(t % 60).toFixed(1).padStart(4, '0')}`;
let t = 0, md = `# پرامپت‌های صدا — ${lesson.series} / درس ${lesson.number}: ${lesson.title}\n\nویدیو بدون صداست. برای هر کلیپ یک فایل صوتی جدا بسازید و دقیقا هم‌طول کلیپ باشد.\n\n## پرامپت کلی گوینده\nصدای گرم، دوستانه و معلم‌گونه، فارسی روان تهرانی، سرعت متوسط (حدود ۲.۵ کلمه در ثانیه)، مکث کوتاه بین جمله‌ها.\n\n`;
lesson.scenes.forEach((s, i) => {
  md += `---\n## کلیپ ${i + 1} — ${s.type} (${fmt(t)} تا ${fmt(t + s.seconds)}، ${s.seconds} ثانیه)\n\n### روایت\n«${s.narration}»\n\nپرامپت: Persian friendly teacher voice, warm, natural pace. Read exactly and finish within ${s.seconds - 0.5}s: «${s.narration}»\n\n### موسیقی\n${s.music || 'ادامه موسیقی قبلی، آرام، پایین‌تر از صدا'}\n\n### افکت‌ها\n${(s.sfx || []).map((x) => `- ثانیه ${x.at} (ویدیو ${fmt(t + x.at)}): ${x.what}`).join('\n') || '- ندارد'}\n\n`;
  t += s.seconds - 0.5; // transitions overlap 15 frames
});
fs.writeFileSync(path.join(out, 'audio-prompts.md'), md);
fs.writeFileSync(path.join(out, 'youtube.md'), `# عنوان\n${lesson.title} | ${lesson.series} درس ${lesson.number} | علی باغبانی\n\n# توضیحات\n${(lesson.youtube?.description) || lesson.scenes.map((s) => s.narration).slice(0, 2).join(' ')}\n\nتنها آموزش پیانوی یک‌دستی توسط علی باغبانی، پیانیست تک‌دست.\nONE HAND, ONE DREAM\n\n# فصل‌ها
${(()=>{let c=0;return lesson.scenes.map((s,i)=>{const l=`${String(Math.floor(c/60)).padStart(2,'0')}:${String(Math.floor(c%60)).padStart(2,'0')} ${s.heading||s.caption||s.type}`;c+=s.seconds-0.5;return l}).join('\n')})()}

# تگ‌ها\n${(lesson.youtube?.tags || ['پیانو', 'آموزش پیانو', 'پیانو یک دست', 'one handed piano', 'left hand piano']).join(', ')}\n`);

// ---- render
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const scale = draft ? 0.5 : 1, crf = draft ? 30 : 18;
const props = {lesson};
const doVideo = async (id, outName) => {
  const comp = await selectComposition({serveUrl, id, inputProps: props});
  const t0 = Date.now();
  await renderMedia({composition: comp, serveUrl, codec: 'h264', pixelFormat: 'yuv420p', crf, scale, outputLocation: path.join(out, outName), inputProps: props, muted: true, concurrency: Math.max(1, (await import('os')).cpus().length - 0), everyNthFrame: 1});
  console.log(`rendered ${outName} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
};
if (!noLong) await doVideo('Lesson', `${name}${draft ? '-draft' : ''}.mp4`);
if (!noShort) await doVideo('Short', `${name}-short${draft ? '-draft' : ''}.mp4`);
const th = await selectComposition({serveUrl, id: 'Thumb', inputProps: props});
await renderStill({composition: th, serveUrl, output: path.join(out, `${name}-thumb.png`), inputProps: props});
console.log('DONE ->', out); console.log(fs.readdirSync(out).join('\n'));
