#!/bin/sh
# sh scripts/mux.sh out/lesson-01.mp4 voice.mp3 [music.mp3]  -> out/lesson-01-final.mp4 (AAC 192k, loudness -14 LUFS for YouTube)
V=$1; A=$2; M=$3; O="${V%.mp4}-final.mp4"
if [ -n "$M" ]; then
 ffmpeg -y -i "$V" -i "$A" -stream_loop -1 -i "$M" -filter_complex "[2:a]volume=0.15[m];[1:a][m]amix=inputs=2:duration=first,loudnorm=I=-14:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
else
 ffmpeg -y -i "$V" -i "$A" -af loudnorm=I=-14:TP=-1.5 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
fi
