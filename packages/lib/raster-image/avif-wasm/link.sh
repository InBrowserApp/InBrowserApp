#!/usr/bin/env bash
set -euo pipefail

codec_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
sdk="${1:?Pass the WASI SDK 34 directory}"
prefix="${2:?Pass the directory containing the installed static libavif and libaom libraries}"

"$sdk/bin/clang" --target=wasm32-wasip1 -O3 -mexec-model=reactor \
  -mllvm -wasm-enable-sjlj -fwasm-exceptions -Wl,--strip-all -Wl,-z,stack-size=1048576 \
  -Wl,--export=malloc -Wl,--export=free \
  -Wl,--export=writer_create -Wl,--export=writer_add -Wl,--export=writer_finish \
  -Wl,--export=writer_size -Wl,--export=writer_destroy \
  -Wl,--export=reader_create -Wl,--export=reader_info -Wl,--export=reader_next \
  -Wl,--export=reader_destroy -I "$prefix/include" "$codec_dir/codec.c" \
  "$prefix/lib/libavif.a" "$prefix/lib/libaom.a" -lsetjmp -o "$codec_dir/../src/avif/codec.wasm"
