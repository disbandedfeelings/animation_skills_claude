# assemble.sh <reel dir>: web/shots.js = tools/header.js + web/body.js, then a syntax check
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cat "$HERE/header.js" "$1/web/body.js" > "$1/web/shots.js" && node --check "$1/web/shots.js" && echo "shots.js ok"
