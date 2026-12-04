#!/usr/bin/env bash
set -euo pipefail

revision=b031159eb74aaa7eef2b026fd85d35bc05ff2095
vendor=$(cd -- "$(dirname -- "$0")" && pwd)
source=$(mktemp -d)
trap 'rm -rf -- "$source"' EXIT

curl -fsSL "https://codeload.github.com/theacodes/kicanvas/tar.gz/$revision" |
  tar -xz --strip-components=1 -C "$source"
patch -d "$source" -p1 < "$vendor/preview.patch"

cat > "$source/renderer.ts" <<'ENTRY'
export { BBox } from "./src/base/math/bbox"
export { KicadPCB, KicadSch } from "./src/kicad"
export { default as theme } from "./src/kicanvas/themes/kicad-default"
export { BoardViewer } from "./src/viewers/board/viewer"
export { SchematicViewer } from "./src/viewers/schematic/viewer"
ENTRY

{
  printf '/*! KiCanvas rendering engine, upstream revision %s\n\n' "$revision"
  sed '/^This project contains copies/,$d' "$source/LICENSE.md"
  cat "$source/third_party/earcut/LICENSE"
  printf '\nNewstroke glyph notices\n'
  sed '/^export /,$d' "$source/src/kicad/text/newstroke-glyphs.ts" |
    sed -E 's@^/\*+ ?@@; s@ ?\*/$@@; s@^ \* ?@@'
  printf '*/\n'
} > "$source/notices.txt"

if [ "$#" -eq 0 ]; then
  set -- pnpm dlx esbuild@0.28.2
fi
"$@" "$source/renderer.ts" --bundle --format=esm --target=es2022 --minify \
  --keep-names --define:DEBUG=false --loader:.glsl=text --loader:.kicad_wks=text \
  --banner:js="$(cat "$source/notices.txt")" --outfile="$vendor/renderer.mjs"
