#!/usr/bin/env bash
set -euo pipefail

codec_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
sdk="${1:?Pass the WASI SDK 34 directory}"
build_dir="$(mktemp -d)"
trap 'rm -rf -- "$build_dir"' EXIT
prefix="$build_dir/install"
jobs="${JOBS:-4}"

curl -fsSL https://storage.googleapis.com/aom-releases/libaom-3.14.1.tar.gz -o "$build_dir/aom.tar.gz"
curl -fsSL https://codeload.github.com/AOMediaCodec/libavif/tar.gz/refs/tags/v1.4.2 -o "$build_dir/avif.tar.gz"
(
  cd "$build_dir"
  sha256sum --check <<'CHECKSUMS'
44bf90dbd23e734d50e70a8c41c285193922938bd0d3bc2ee56764d181d55ef5  aom.tar.gz
2b645287340ba5a631d268b551dc2d72bd73ac33335962dd36dcdb6d8366921d  avif.tar.gz
CHECKSUMS
  mkdir aom avif
  tar -xzf aom.tar.gz --strip-components=1 -C aom
  tar -xzf avif.tar.gz --strip-components=1 -C avif
)

common=(-G Ninja -DCMAKE_BUILD_TYPE=Release "-DCMAKE_TOOLCHAIN_FILE=$sdk/share/cmake/wasi-sdk-p1.cmake" "-DCMAKE_INSTALL_PREFIX=$prefix")
exception_flags="-mllvm -wasm-enable-sjlj -fwasm-exceptions -ffile-prefix-map=$build_dir=/build"
cmake -S "$build_dir/aom" -B "$build_dir/aom-build" "${common[@]}" \
  "-DCMAKE_C_FLAGS=$exception_flags" "-DCMAKE_CXX_FLAGS=$exception_flags" \
  -DAOM_TARGET_CPU=generic -DCONFIG_MULTITHREAD=0 -DCONFIG_RUNTIME_CPU_DETECT=0 \
  -DCONFIG_WEBM_IO=0 -DENABLE_DOCS=OFF -DENABLE_EXAMPLES=OFF -DENABLE_TESTDATA=OFF \
  -DENABLE_TESTS=OFF -DENABLE_TOOLS=OFF -DCONFIG_AV1_DECODER=1 -DCONFIG_AV1_ENCODER=1
cmake --build "$build_dir/aom-build" --target install --parallel "$jobs"

PKG_CONFIG_LIBDIR="$prefix/lib/pkgconfig" cmake -S "$build_dir/avif" -B "$build_dir/avif-build" "${common[@]}" \
  "-DCMAKE_PREFIX_PATH=$prefix" "-DCMAKE_C_FLAGS=-ffile-prefix-map=$build_dir=/build" \
  -DBUILD_SHARED_LIBS=OFF -DAVIF_CODEC_AOM=SYSTEM -DAVIF_LIBYUV=OFF \
  -DAVIF_BUILD_APPS=OFF -DAVIF_BUILD_TESTS=OFF
cmake --build "$build_dir/avif-build" --target install --parallel "$jobs"
bash "$codec_dir/link.sh" "$sdk" "$prefix"
