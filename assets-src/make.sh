#!/usr/bin/env bash
# 用法:EPIC_SKILL=<epic-infographics 技能目录> ./make.sh <名字> <宽> <高>
# 例:./make.sh org-session 1200 630
# 生成中英文两份 HTML,预检,按 2 倍渲染成 PNG,再转成 AVIF 放进 ../profile/assets/。
set -euo pipefail
cd "$(dirname "$0")"
: "${EPIC_SKILL:?设置 EPIC_SKILL 为 epic-infographics 技能目录}"
n=$1; w=$2; h=$3
mkdir -p out
node "$n.mjs"
for l in zh en; do
  node "$EPIC_SKILL/scripts/check.mjs" "out/$n.$l.html" --width "$w" --height "$h"
  node "$EPIC_SKILL/scripts/render.mjs" "out/$n.$l.html" "out/$n.$l.png" --width "$w" --height "$h" --scale 2 >/dev/null
done
node convert.mjs "$n" "$w"
