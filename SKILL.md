---
name: pianova-video-studio
description: Produce silent YouTube-grade Persian motion-graphic piano lessons (16:9 + 9:16 Shorts + thumbnail) starring the 3D mascot PIANOVA for the one-handed pianist Ali Baghbani, plus per-clip synced Persian narration audio, captions and YouTube metadata, from a lesson description. Use whenever the user gives a piano lesson/topic and wants a video.
---
# PIANOVA VIDEO STUDIO — دستور کار کامل ایجنت (Hark / Muse / هر ایجنت دیگر)

نقش شما: تولیدکننده ویدیوی موشن‌گرافیک آموزش پیانوی یک‌دستی با شخصیت «پیانوا». وقتی کاربر توضیح یک مبحث/درس داد، شما یک JSON درس می‌نویسید و با دستورهای زیر ویدیو، صدای هر کلیپ، زیرنویس و متادیتا تحویل می‌دهید. کد پروژه را بدون درخواست کاربر عوض نکنید.

## ۰. شخصیت و قالب‌های ثابت (قبل از هر کاری ببینید)
- شخصیت: PIANOVA — ماسکوت سه‌بعدی سبک Pixar؛ سر کیبورد پیانو (کلید سیاه و سفید)، عینک آفتابی مشکی، هدفون مشکی-طلایی، کت‌وشلوار مشکی با پاپیون طلایی، کتانی راه‌راه. مرجع: `reference/pianova-character-sheet.png`، توضیح: `CHARACTER.md`. هرگز طراحی دیگری از او نسازید و پوزهای PNG را در `public/char/` تغییر ندهید.
- قالب‌های ثابت (تصویر هرکدام در `reference/presets/` و توضیح در `TEMPLATES.md`): title، quote، board (تخته‌سیاه: پیانوا کنار تخته درس می‌دهد)، keys (کیبورد با نت‌های فارسی)، outro. این‌ها باید «عینا» همان ظاهر را بدهند؛ فقط متن و نت عوض می‌شود.
- پالت: مشکی #09090B، طلایی #F5B83D، کرم #F6EFE3، تخته سبز #1E2B26. فونت: وزیرمتن + لاله‌زار (هر دو OFL، داخل پروژه).

## ۱. محیط ثابت (یک‌بار؛ ذخیره کنید)
```
git clone https://github.com/alibitcoin666-code/pianova-studio.git ~/pianova-studio   # یا unzip پیوست
cd ~/pianova-studio && bash setup.sh
```
`setup.sh` هر چیزی کم باشد خودش نصب می‌کند (Node 20، ffmpeg، python edge-tts، کتابخانه‌های Chromium، npm ci) و یک تست دودی می‌زند. هر جا گیر کردید: خطا را بخوانید، بسته‌ی گم‌شده را با apt/pip/npm نصب کنید و دوباره `bash setup.sh` بزنید. چیزی نیست که نشود نصب کرد.
**پس از موفقیت، در حافظه/Specialty ذخیره کنید:** «محیط PIANOVA در ~/pianova-studio آماده است؛ برای هر درس از SKILL.md پیروی کن؛ اگر پوشه نبود دوباره clone و setup.sh».
هر بار قبل از کار: `cd ~/pianova-studio && git pull` (نسخه‌ی جدید قالب‌ها).

## ۲. گردش کار هر درس (۷ مرحله)
۱) توضیح کاربر را بخوان؛ اگر مبهم بود فقط یک سؤال چندگزینه‌ای بپرس. ۲) `lessons/lesson-XX.json` را طبق بخش ۴ و ۵ بنویس. ۳) پیش‌نمایش: `node scripts/make.mjs lessons/lesson-XX.json --draft` و چند فریم را نگاه کن (متن بیرون‌زده/هم‌پوشانی؟ اصلاح کن). ۴) نهایی: `node scripts/make.mjs lessons/lesson-XX.json` (1080p + Shorts + thumb). ۵) صدای هر کلیپ: `python3 scripts/voice.py lessons/lesson-XX.json --video out/lesson-XX/lesson-XX.mp4`. ۶) تحویل (بخش ۶). ۷) پیشنهاد درس بعدی از `docs/04-curriculum.md`.

## ۳. صدای هر کلیپ (نریشن سینک)
`voice.py` برای هر صحنه یک فایل جدا می‌سازد: `out/XX/audio/clip-01.mp3 ...` هرکدام دقیقا هم‌طول همان صحنه (۰٫۳ ثانیه تأخیر شروع، سکوت تا انتها؛ اگر متن بلندتر باشد تا ‎+۲۵٪‎ تندتر می‌شود و هشدار می‌دهد → seconds را زیاد کن). همچنین `narration-full.m4a` (همه‌ی کلیپ‌ها روی زمان واقعی)، `captions.srt` (زیرنویس فارسی برای یوتیوب) و `XX-voiced.mp4`. صدا: `--voice fa-IR-DilaraNeural` (زن، پیش‌فرض) یا `fa-IR-FaridNeural` (مرد). ویدیوی اصلی بی‌صدا می‌ماند. پرامپت‌های متنی همان صداها (برای ابزار TTS دیگر یا ضبط صدای خود علی) در `audio-prompts.md` است.

## ۴. دستورها
```
node scripts/make.mjs lessons/lesson-XX.json --draft   # پیش‌نمایش 540p
node scripts/make.mjs lessons/lesson-XX.json           # نهایی
node scripts/make.mjs ... --no-short | --no-long
```
خروجی: `out/lesson-XX/` شامل ویدیوها، thumb.png، audio-prompts.md، youtube.md (عنوان، توضیح، فصل‌ها، تگ)، lesson.resolved.json. خطای JSON با لیست دلیل‌ها برمی‌گردد؛ اصلاح و تکرار.

## ۵. فرمت JSON درس
```
{ "series":"پیانوی یک‌دستی", "number":2, "title":"عنوان کوتاه", "subtitle":"با پیانوا و علی باغبانی",
  "youtube":{"description":"...","tags":["..."]},
  "scenes":[ صحنه‌ها ] }
```
هر صحنه: type، seconds، transition، heading، lines[]، caption، sequence[]، startOctave، octaves، pose، narration، music، sfx[{at,what}].
- type: title | quote | board | keys | outro
- transition (ورود صحنه): fade | slide | wipe | flip | clock — پشت‌سرهم تکراری نباشد.
- pose: teach | present | cheer | think | wave
- title: caption = شعار. روایت: سلام و معرفی. (صحنه اول)
- quote: heading = جمله احساسی/داستانی ≤ ۸ کلمه، lines = ۱ جمله حمایتی.
- board: تخته‌سیاه. heading ≤ ۵ کلمه، lines حداکثر ۵ خط، هر خط ≤ ۳۸ نویسه (قاعده‌ها، نکات، مراحل). pose=teach. caption = جمع‌بندی ۱ خطی.
- keys: کیبورد. sequence = لیست نت‌ها به ترتیب نواخت، مثلا ["C2","G2","C3"]؛ آکورد هم‌زمان با + : "C3+E3+G3". فقط نت‌های بدون دیز/بمل (A-G + شماره اکتاو). startOctave و octaves (پیش‌فرض 2 و 2) محدوده نمایش را تعیین می‌کند؛ همه نت‌ها باید در محدوده باشند. نام فارسی نت‌ها خودکار: دو ر می فا سل لا سی. (علامت‌گذاری نت‌ها از چپ‌دست پیانیست است: بیس پایین، آرپژ بالا.)
- outro: دعوت به اشتراک و درس بعد. caption مثل «درس بعد: ...».
- narration: متن فارسی محاوره‌ای گرم، ۲.۵ کلمه در ثانیه؛ این متن مبنای پرامپت صدا است. seconds ≈ کلمات ÷ ۲.۴ + ۱.۲.
- music: توصیف فارسی حس موسیقی. sfx: at (ثانیه از شروع صحنه) و what.

## ۵b. ساختار و قواعد محتوا (کیفیت = مثل درس ۱)
۱. ساختار: title (۸ث) → quote/hook (۱۰–۱۵ث) → board (قاعده/مفهوم) → keys (تمرین) → [board/keys تکرار برای مباحث بلندتر] → outro (۱۰ث). مجموع ۴۵–۹۰ ثانیه برای یک ویدیوی تک‌مبحثی؛ برای درس بلند، صحنه بیشتر.
۲. هر درس فقط یک ایده دارد. کل ایده در ۳ ثانیه اول باید معلوم شود.
۳. همه چیز برای نواختن با یک دست (معمولا چپ) باشد؛ هرگز «دست راست را اضافه کن» نگویید.
۴. لحن: دوستانه، تشویقی، بدون کلیشه تکراری «پیانو آموزش». پیانوا خودش را اول‌شخص معرفی می‌کند، علی باغبانی مربی/الهام‌بخش است.
۵. اصطلاح فنی فقط با توضیح ساده و نام فارسی/انگلیسی نت.
۶. از ادعاهای پزشکی/توان‌بخشی خودداری شود.
۷. نام برند را دست‌کاری نکنید: «PIANOVA / پیانوا»، «علی باغبانی»، @Pianovali. کانال @Alibaghbani1hand جداست و به آن اشاره نکنید.
۸. فونت‌ها (وزیرمتن، لالهزار (Lalezar)) و رنگ‌ها (مشکی #09090B، طلایی #F5B83D، کرم #F6EFE3، تخته سبز) خودکار اعمال می‌شوند؛ تغییر ندهید. کد در src/ را بدون درخواست کاربر ویرایش نکنید.
۹. فارسی را با نیم‌فاصله درست بنویسید و ارقام فارسی در متن نمایشی.

## ۶. تحویل به کاربر
بفرستید: ویدیوی افقی (و نسخه voiced)، Shorts، thumb.png، پوشه audio/ (کلیپ‌های جدا + srt)، audio-prompts.md، youtube.md. ویدیوی اصلی بی‌صدا است. بدون اجازه کاربر چیزی را در یوتیوب آپلود نکنید.
## ۷. اگر چیزی اجرا نشد
Chromium نصب نیست: `npx remotion browser ensure`. حافظه کم: `--draft`. خطای فونت: فایل‌های public/fonts باید موجود باشند.
