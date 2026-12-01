#!/usr/bin/env bash
# 스타일 변경 확인용 스크린샷. 라이트·다크 × 데스크톱·모바일로 주요 페이지를 찍는다.
#
#   npm run screenshot                # draft 글 포함해서 빌드 후 촬영
#   npm run screenshot -- /blog/foo/  # 특정 경로만
#
# 결과: .screenshots/<page>-<theme>-<device>.png  (git에는 올리지 않음)
set -euo pipefail

CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser || echo "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")}"
PORT="${PORT:-4399}"
OUT=".screenshots"

if [ "$#" -gt 0 ]; then
  PAGES=("$@")
else
  PAGES=("/" "/blog/")
  FIRST_POST=$(ls content/posts/*.mdx 2>/dev/null | head -1 | xargs -I{} basename {} .mdx || true)
  [ -n "$FIRST_POST" ] && PAGES+=("/blog/$FIRST_POST/")
fi

SHOW_DRAFTS=1 npx next build >/dev/null
rm -rf "$OUT" && mkdir -p "$OUT"

python3 -m http.server "$PORT" --directory out >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT
sleep 1

for page in "${PAGES[@]}"; do
  name=$(echo "$page" | sed 's#^/##; s#/$##; s#/#_#g'); name=${name:-home}
  for theme in light dark; do
    # Blink PreferredColorScheme: 0 = dark, 1 = light
    scheme=$([ "$theme" = dark ] && echo 0 || echo 1)
    for device in desktop mobile; do
      size=$([ "$device" = mobile ] && echo "390,1400" || echo "1280,1400")
      "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
        --blink-settings="preferredColorScheme=$scheme" \
        --window-size="$size" --virtual-time-budget=4000 \
        --screenshot="$OUT/$name-$theme-$device.png" \
        "http://localhost:$PORT$page" >/dev/null 2>&1
    done
  done
done

ls -1 "$OUT"
