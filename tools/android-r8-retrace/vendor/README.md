# Browser Retrace engine

The tool runs [Mozilla rs_retrace 0.0.2](https://crates.io/crates/rs_retrace/0.0.2)
in a Web Worker. The Rust adapter under `src/` passes UTF-8 mapping and stack
text to the in-memory retracer and returns UTF-8 output. Each worker processes
one request, then releases its WebAssembly memory when the page terminates it.

To rebuild the checked-in binary, install the pinned Rust toolchain and run

```sh
rustup toolchain install 1.91.1 --profile minimal --target wasm32-unknown-unknown
./rebuild.sh
```

Cargo.lock pins the source packages and their checksums. The corresponding
Mozilla engine source is available from the
[versioned source archive](https://static.crates.io/crates/rs_retrace/rs_retrace-0.0.2.crate).
The Mozilla engine is unmodified. See THIRD_PARTY_NOTICES.txt for the licenses
shipped with the binary.
