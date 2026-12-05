// node scripts/new-lesson.mjs 2 "عنوان درس"  -> lessons/lesson-02.json (starter from template)
import fs from 'fs';
const n = Number(process.argv[2] || 2), title = process.argv[3] || 'درس جدید';
const t = JSON.parse(fs.readFileSync('lessons/lesson-01.json', 'utf8')); t.number = n; t.title = title; t.subtitle = '';
fs.writeFileSync(`lessons/lesson-${String(n).padStart(2, '0')}.json`, JSON.stringify(t, null, 1)); console.log('created');
