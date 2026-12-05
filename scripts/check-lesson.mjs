import fs from 'fs';
const file = process.argv[2] || 'lessons/lesson-01.json';
const L = JSON.parse(fs.readFileSync(file, 'utf8')); let bad = 0;
L.scenes.forEach((s, i) => {
  const need = s.narration.split(/\s+/).length / 2.5;
  if (need > s.seconds - 0.3) { console.log(`WARN clip ${i + 1}: narration needs ~${need.toFixed(1)}s but clip is ${s.seconds}s`); bad++; }
});
console.log(bad ? `${bad} warnings` : 'OK'); process.exit(0);
