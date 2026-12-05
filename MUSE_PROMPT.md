# پرامپت آماده برای Muse (muse.ai، ایجنت Meta)
Muse یک VM لینوکسی دائمی با ترمینال/مرورگر/فایل‌سیستم دارد و حافظه‌اش در فایل‌هایی مثل MEMORY.md روی همان VM ذخیره می‌شود. این را در چت بفرست.

---
یک Skill و محیط دائمی برای تولید ویدیوی آموزش پیانو بساز:
1) روی VM خودت: `git clone https://github.com/alibitcoin666-code/pianova-studio.git ~/pianova-studio && cd ~/pianova-studio && bash setup.sh`. اگر چیزی نصب نبود یا خطا داد خودت نصبش کن و دوباره اجرا کن تا تست دودی OK شود.
2) SKILL.md، CHARACTER.md، TEMPLATES.md و تصاویر reference/ را بخوان و محتوای SKILL.md را به‌صورت یک skill با نام pianova-video-studio ذخیره کن (در پوشه skills خودت) و در MEMORY.md بنویس: «محیط PIANOVA در ~/pianova-studio؛ برای هر درس پیانو از skill پیروی کن؛ اگر پوشه نبود clone + setup.sh؛ قبل از کار git pull».
3) از این به بعد با هر توضیح مبحث/درس: JSON درس بنویس، draft بساز و فریم‌ها را بررسی کن، نسخه نهایی افقی + Shorts + تامبنیل را بساز، با scripts/voice.py برای هر کلیپ فایل صوتی جدا و دقیقا هم‌طول (clip-01.mp3 ...) + captions.srt + نسخه voiced بساز و با youtube.md و audio-prompts.md به من بده.
4) کد را تغییر نده و چیزی را بدون اجازه من منتشر نکن.
وقتی آماده شد خبر بده و منتظر اولین درس باش.
---
