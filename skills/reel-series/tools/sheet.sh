# sheet.sh <out.jpg> t1 t2 ... (up to 8), run from a reel folder: renders stills at those seconds and tiles them 4 x 2
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
E="$(cd "$HERE/../../stick-figure/engine" && pwd)"
KIT="${KIT:-$(cd "$E/../../../kit" 2>/dev/null && pwd)}"
export NODE_PATH="${NODE_PATH:-$KIT/node_modules}"
out=$1; shift; ts=$(IFS=,; echo "$*")
node "$E/tools/render.js" stills "$ts" 2>&1 | grep -E "err|Error" | head -5
args=(); fl=""; n=0
for t in "$@"; do args+=(-i "$(printf "stills/s_%.2f.jpg" "$t")"); fl="$fl[$n]scale=360:640[v$n];"; n=$((n+1)); done
while [ $n -lt 8 ]; do args+=(-f lavfi -i "color=black:s=360x640"); fl="$fl[$n]null[v$n];"; n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -filter_complex "${fl}[v0][v1][v2][v3][v4][v5][v6][v7]xstack=inputs=8:layout=0_0|360_0|720_0|1080_0|0_640|360_640|720_640|1080_640" "$out"
