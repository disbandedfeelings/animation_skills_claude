# sheet.sh out.jpg t1 t2 ... (up to 8), run from reel folder; renders stills then tiles them 4 wide
out=$1; shift; ts=$(IFS=,; echo "$*")
NODE_PATH="C:/Users/eunso/.claude/kit/node_modules" node C:/Users/eunso/.claude/skills/stick-figure/engine/tools/render.js stills "$ts" 2>&1 | grep -E "err|Error" | head -5
args=(); fl=""; n=0; lay=""
for t in "$@"; do f=$(printf "stills/s_%.2f.jpg" "$t"); args+=(-i "$f"); fl="$fl[$n]scale=360:640[v$n];"; n=$((n+1)); done
while [ $n -lt 8 ]; do args+=(-f lavfi -i "color=black:s=360x640"); fl="$fl[$n]null[v$n];"; n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -filter_complex "${fl}[v0][v1][v2][v3][v4][v5][v6][v7]xstack=inputs=8:layout=0_0|360_0|720_0|1080_0|0_640|360_640|720_640|1080_640" "$out"
