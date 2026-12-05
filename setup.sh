#!/usr/bin/env bash
# Self-healing bootstrap. Safe to re-run. Installs whatever is missing, then runs a smoke test.
set -e
say(){ echo "[setup] $*"; }
SUDO=""; [ "$(id -u)" != 0 ] && command -v sudo >/dev/null && SUDO="sudo"
# Node >= 18
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 18 ]; then
  say "installing Node 20"
  if command -v apt-get >/dev/null; then curl -fsSL https://deb.nodesource.com/setup_20.x | $SUDO bash - && $SUDO apt-get install -y nodejs
  else curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash && . "$HOME/.nvm/nvm.sh" && nvm install 20; fi
fi
# ffmpeg
if ! command -v ffmpeg >/dev/null; then
  say "installing ffmpeg"
  if command -v apt-get >/dev/null; then $SUDO apt-get update -y && $SUDO apt-get install -y ffmpeg
  else pip install -q imageio-ffmpeg && ln -sf "$(python3 -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())')" "$HOME/.local/bin/ffmpeg"; fi
fi
command -v python3 >/dev/null || { say "python3 missing"; $SUDO apt-get install -y python3 python3-pip; }
python3 -c "import edge_tts" 2>/dev/null || pip install -q --user edge-tts || pip install -q --break-system-packages edge-tts
# Chromium libs for Remotion (Linux)
if command -v apt-get >/dev/null; then $SUDO apt-get install -y libnss3 libdbus-1-3 libatk1.0-0 libgbm-dev libasound2 libxrandr2 libxkbcommon-dev libxfixes3 libxcomposite1 libxdamage1 libatk-bridge2.0-0 libcups2 2>/dev/null || true; fi
[ -d node_modules ] || npm ci
npx remotion browser ensure >/dev/null 2>&1 || true
say "smoke test (draft, 1 lesson, landscape only)"
node scripts/make.mjs lessons/lesson-02.json --draft --no-short
say "OK -> out/lesson-02/  (environment ready; just give me a lesson topic)"
