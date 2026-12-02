# veraPDF browser engine

The pinned `@typfolio/verapdf-wasm` package supplies the original veraPDF 1.30.3 WebAssembly binary and its GraalVM-generated loader. The worker streams and compiles the bundled asset on demand. It handles gzip assets and streams already decoded by Fetch. The source PDF is read and validated inside that worker.

The browser build cannot run some desktop Java routines. For example, veraPDF's LZW content-stream decoder uses a Java Image I/O method that can fail inside WebAssembly. The tool shows an incomplete check when this happens, and users can open the original PDF in desktop veraPDF.

The archive served by the licenses link contains the package's `LICENSE`, `LICENSE-APACHE`, `java/`, `generated/licenses/`, `generated/THIRD_PARTY_NOTICES.md`, `generated/provenance.json`, and the original `generated/verapdf.js`. Its `generated/launcher-GPL-2-classpath.txt` is the full [OpenJDK launcher license](https://github.com/openjdk/jdk25u/blob/jdk-25.0.3%2B9/LICENSE). The [pinned Typfolio source](https://github.com/HelioCampus/typfolio/tree/fcd704370018becf714069f4db69bcb1f49d829a/packages/verapdf-wasm) and the source references in the notices identify the build scripts and upstream libraries. The included GraalVM runtime is redistributed under the no-fee terms in `generated/licenses/oracle-graalvm/LICENSE.txt`.

When updating the engine, update the version in `protocol.ts`, refresh the notice archive from the new npm package, and rerun the corpus and browser checks.
