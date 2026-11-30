#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
dist=../../../../apps/web/public/dwg-engine/v1
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

dotnet publish -c Release --artifacts-path "$work/build" -o "$work/publish"
framework="$work/publish/wwwroot/_framework"
test -f "$framework/dotnet.js"
mkdir -p "$dist"
find "$dist" -maxdepth 1 -type f -delete
cp "$framework"/*.wasm "$dist/"
for script in "$framework"/*.js; do
  sed -e '/^\/\/# sourceMappingURL=/d' -e 's/[[:blank:]]*$//' "$script" > "$dist/${script##*/}"
done
