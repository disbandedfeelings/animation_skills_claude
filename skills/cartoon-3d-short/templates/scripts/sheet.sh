# sheet.sh out.jpg prefix f1 f2 ... (up to 8): tiles <prefix><f>.jpg 4 wide at 360x640
out=$1; pre=$2; shift 2; args=(); fl=""; n=0
for f in "$@"; do args+=(-i "$pre$f.jpg"); fl="$fl[$n]scale=360:640[v$n];"; n=$((n+1)); done
while [ $n -lt 8 ]; do args+=(-f lavfi -i "color=black:s=360x640"); fl="$fl[$n]null[v$n];"; n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -frames:v 1 -filter_complex "${fl}[v0][v1][v2][v3][v4][v5][v6][v7]xstack=inputs=8:layout=0_0|360_0|720_0|1080_0|0_640|360_640|720_640|1080_640" "$out"
