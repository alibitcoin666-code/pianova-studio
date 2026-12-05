// Usage: node scripts/audio-prompts.mjs lessons/lesson-01.json  -> out/<lesson>-audio-prompts.md
import fs from 'fs';
import path from 'path';
const file = process.argv[2] || 'lessons/lesson-01.json';
const L = JSON.parse(fs.readFileSync(file, 'utf8'));
const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${(t % 60).toFixed(1).padStart(4, '0')}`;
let t = 0, md = `# پرامپت‌های صدا — ${L.series} / درس ${L.number}: ${L.title}\n\nمجموع مدت: ${L.scenes.reduce((a, s) => a + s.seconds, 0)} ثانیه — ویدیو بدون صداست؛ هر کلیپ را جداگانه بسازید و با \`npm run mux\` یا CapCut روی ویدیو بگذارید.\n\n## پرامپت کلی صداگذار (یک بار استفاده شود)\nصدای گرم، دوستانه و معلم‌گونه، فارسی تهرانی روان، سرعت متوسط (حدود ۲.۵ کلمه در ثانیه)، مکث کوتاه بین جمله‌ها، بدون اغراق. هر فایل دقیقا برابر مدت کلیپ باشد؛ اگر کوتاه‌تر شد سکوت انتهایی اضافه شود.\n\n`;
L.scenes.forEach((s, i) => {
  const words = s.narration.split(/\s+/).length, est = (words / 2.5).toFixed(1);
  md += `---\n## کلیپ ${i + 1} — ${s.type} (${fmt(t)} تا ${fmt(t + s.seconds)}، ${s.seconds} ثانیه)\n\n### روایت (Voice-over)\nمتن: «${s.narration}»\n\nپرامپت: Persian female/male friendly teacher voice, warm, natural pace, read exactly this text and finish within ${s.seconds - 0.5} seconds (estimated ${est}s): «${s.narration}»\n\n### موسیقی زمینه\n${s.music || 'ادامه موسیقی قبلی، آرام، پیانوی سبک، پایین‌تر از صدا (-18dB)'}\n\n### افکت‌ها (سینک)\n${(s.sfx || []).map((x) => `- ثانیه ${x.at} (ویدیو: ${fmt(t + x.at)}): ${x.what}`).join('\n') || '- ندارد'}\n\n`;
  t += s.seconds;
});
fs.mkdirSync('out', {recursive: true});
const o = path.join('out', path.basename(file, '.json') + '-audio-prompts.md');
fs.writeFileSync(o, md); console.log('wrote', o);
