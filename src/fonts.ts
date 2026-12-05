import {staticFile, delayRender, continueRender} from 'remotion';
const files: [string, string, string][] = [
  ['Vazirmatn', 'Vazirmatn-Regular.woff2', '400'],
  ['Vazirmatn', 'Vazirmatn-Medium.woff2', '500'],
  ['Vazirmatn', 'Vazirmatn-Bold.woff2', '700'],
  ['Vazirmatn', 'Vazirmatn-Black.woff2', '900'],
  ['Lalezar', 'Lalezar-Regular.ttf', '400'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(files.map(async ([fam, file, weight]) => {
    const f = new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight});
    await f.load();
    document.fonts.add(f);
  })).then(() => continueRender(h)).catch(() => continueRender(h));
}
