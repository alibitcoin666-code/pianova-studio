#!/usr/bin/env python3
"""Per-clip Persian narration, synced to each scene, then mixed into a voiced MP4.
usage: python3 scripts/voice.py lessons/lesson-02.json [--voice fa-IR-DilaraNeural|fa-IR-FaridNeural] [--video out/lesson-02/lesson-02.mp4]
Free: Microsoft Edge neural TTS via the edge-tts package (needs internet, no key).
Outputs in out/<name>/audio/: clip-01.mp3 .. (each EXACTLY scene-length, silence padded), narration-full.m4a, captions.srt, and <name>-voiced.mp4 if --video given."""
import sys, os, json, asyncio, subprocess, math
try:
    import edge_tts
except ImportError:
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-q', 'edge-tts']); import edge_tts
a = sys.argv[1:]; f = a[0]; name = os.path.splitext(os.path.basename(f))[0]
opt = lambda k, d=None: a[a.index(k)+1] if k in a else d
voice = opt('--voice', 'fa-IR-DilaraNeural'); video = opt('--video')
les = json.load(open(f)); out = f'out/{name}/audio'; os.makedirs(out, exist_ok=True)
dur = lambda p: float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]).decode())
srt = lambda t: f"{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int(t%1*1000):03}"
async def tts(text, rate, p):
    await edge_tts.Communicate(text, voice, rate=rate).save(p)
t0 = 0.0; starts = []; caps = []; n = len(les['scenes'])
for i, s in enumerate(les['scenes']):
    L = s['seconds'] if s.get('seconds') else 10
    room = L - 0.3 - (0.3 if i < n-1 else 0.1)   # start delay 0.3s, keep tail clear
    raw = f'{out}/raw-{i+1:02}.mp3'; rate = '+0%'
    asyncio.run(tts(s['narration'], rate, raw)); d = dur(raw)
    if d > room:                                  # speed up (max +25%) so it fits the clip
        pct = min(25, math.ceil((d/room - 1)*100)+1); rate = f'+{pct}%'; asyncio.run(tts(s['narration'], rate, raw)); d = dur(raw)
        if d > room: print(f'WARN clip {i+1}: narration {d:.1f}s > room {room:.1f}s -> increase scene seconds'); 
    o = f'{out}/clip-{i+1:02}.mp3'
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',raw,'-af',f'adelay=300|300,apad=whole_dur={L}','-t',str(L),'-c:a','libmp3lame','-q:a','2',o])
    os.remove(raw); starts.append(t0); caps.append((t0+0.3, t0+0.3+d, s['narration']))
    print(f'clip {i+1}: {d:.1f}s speech in {L}s clip rate {rate}'); t0 += L - 0.5
# full track = clips placed at scene starts
cmd = ['ffmpeg','-v','error','-y']; flt = []
for i in range(n): cmd += ['-i', f'{out}/clip-{i+1:02}.mp3']; flt.append(f'[{i}]adelay={int(starts[i]*1000)}|{int(starts[i]*1000)}[a{i}]')
flt.append(''.join(f'[a{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,loudnorm=I=-16:TP=-1.5[o]')
subprocess.check_call(cmd + ['-filter_complex', ';'.join(flt), '-map', '[o]', '-c:a', 'aac', '-b:a', '192k', f'{out}/narration-full.m4a'])
open(f'{out}/captions.srt','w').write('\n'.join(f'{k+1}\n{srt(s)} --> {srt(e)}\n{t}\n' for k,(s,e,t) in enumerate(caps)))
if video:
    vo = f'out/{name}/{name}-voiced.mp4'
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',video,'-i',f'{out}/narration-full.m4a','-c:v','copy','-c:a','aac','-shortest','-movflags','+faststart',vo]); print('voiced ->', vo)
print('done ->', out)
