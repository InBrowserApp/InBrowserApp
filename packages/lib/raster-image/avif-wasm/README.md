# Animated AVIF codec

`codec.c` wraps libavif 1.4.2 and libaom 3.14.1 for the animation worker. The
worker exchanges RGBA frames through WASM memory and keeps a single codec
instance per conversion. The AVIF writer uses 8-bit YUV 4:4:4 with lossy color
and lossless alpha. It stores frame durations in milliseconds and specifies
whether playback is once-only, repeated, or infinite.

Rebuild the checked-in `src/avif/codec.wasm` with the following command. The
script verifies the source archive hashes. It requires CMake, Ninja,
pkg-config, and [WASI SDK 34](https://github.com/WebAssembly/wasi-sdk/releases/tag/wasi-sdk-34).
Use an absolute path to the SDK directory.

```sh
bash packages/lib/raster-image/avif-wasm/build.sh /path/to/wasi-sdk-34.0
```

The [distributed notices](../../../../apps/web/public/animated-avif-licenses.txt)
include libavif, libaom, the libaom patent license, WASI libc, and the LLVM
compiler runtime.
