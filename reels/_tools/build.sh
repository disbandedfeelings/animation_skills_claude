# build.sh <reel dir> [workers]: audio mix, render shots, join, mux (voice + alignment already done)
set -e
cd "$1"; NAME=$(basename "$(pwd)"); W=${2:-6}
PY=C:/Users/eunso/.claude/kit/.venv/Scripts/python.exe; E=C:/Users/eunso/.claude/skills/stick-figure/engine
export NODE_PATH=C:/Users/eunso/.claude/kit/node_modules
$PY audio.py
rm -rf seg; mkdir -p seg
N=$(grep -c "SHOTS.push" web/shots.js); pids=()
for ((w = 0; w < W; w++)); do ids=""; for ((i = w; i < N; i += W)); do ids="${ids:+$ids,}$i"; done
  [ -n "$ids" ] && { node $E/tools/render.js segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }; done
for p in "${pids[@]}"; do wait "$p"; done
[ "$(ls seg/shot_??.mp4 | wc -l)" -eq "$N" ] || { echo "a shot failed, see seg/log*.txt"; exit 1; }
(cd seg && for f in shot_??.mp4; do echo "file '$f'"; done > list.txt)
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$NAME.part.mp4"
mv "$NAME.part.mp4" "$NAME.mp4"; echo "done: $(pwd)/$NAME.mp4"
