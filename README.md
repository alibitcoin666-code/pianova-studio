# Pianova Studio — سیستم تولید ویدیوی آموزش پیانو با استیک‌من پیانو

## سه فرمان
1. `node scripts/new-lesson.mjs 2 "عنوان درس"` ← ساخت درس از قالب
2. فایل `lessons/lesson-02.json` را ویرایش کنید (نوع صحنه‌ها: intro, text, keys, outro؛ هر صحنه narration و sfx دارد)
3. در GitHub: Actions → Render lesson → Run workflow ← MP4 و تامبنیل و فایل پرامپت صدا در Artifacts

اجرای محلی (اختیاری): `npm i && npm run render lessons/lesson-02.json`، `npm run audio lessons/lesson-02.json`، `npm run check`.

## جریان صدا
ویدیو بدون صدا رندر می‌شود. `out/<lesson>-audio-prompts.md` برای هر کلیپ متن روایت، موسیقی و افکت با زمان دقیق دارد. صدا را با هر ابزار TTS/موسیقی بسازید و `sh scripts/mux.sh out/lesson-02.mp4 voice.mp3 [music.mp3]` برای ترکیب و نرمال‌سازی -14 LUFS.

## قالب‌های ثابت برند
`src/brand.ts` (رنگ، فونت، شعار)، `Character.tsx` (پوزهای idle/point/wave/cheer/think/present)، `Keyboard.tsx`، `Typo.tsx`، صحنه‌های intro/text/keys/outro و Thumbnail.

## ایجنت‌ها (Hark / Muse)
SKILL.md دستور کامل، HARK_PROMPT.md و MUSE_PROMPT.md پرامپت اول، setup.sh نصب خودکار، scripts/voice.py نریشن جدا برای هر کلیپ، CHARACTER.md و TEMPLATES.md + reference/ برای شناخت شخصیت و قالب‌ها.
