#!/bin/sh
set -eu
cd -- "$(dirname -- "$0")"
build_dir="$(mktemp -d)"
trap 'rm -rf -- "$build_dir"' EXIT
export CARGO_TARGET_DIR="$build_dir"
export RUSTFLAGS="--remap-path-prefix=${CARGO_HOME:-$HOME/.cargo}=/cargo"
cargo +1.91.1 build --locked --release --target wasm32-unknown-unknown
cp "$build_dir/wasm32-unknown-unknown/release/browser_retrace.wasm" retrace.wasm
