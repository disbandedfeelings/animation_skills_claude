# assemble.sh <reel dir>: shots.js = header + body
cat C:/Users/eunso/Documents/roblox_niche/reels/_tools/header.js "$1/web/body.js" > "$1/web/shots.js" && node --check "$1/web/shots.js"
