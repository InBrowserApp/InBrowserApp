# PDF grayscale WebAssembly engine

The adapter builds FynePDF Grayscale 0.1.1 with QPDF, OpenJPEG, Little CMS, and the Emscripten JPEG and zlib ports. It makes a local copy of the PDF and rewrites its colors without rendering the pages to images.

Activate Emscripten 4.0.10 and use CMake, Ninja, Git, and gzip to run `./engine/build.sh` from the tool directory. The script fetches pinned sources and generates the JavaScript loader and gzip-compressed WebAssembly asset. The worker decompresses the asset before instantiation.

The PDF structure patch preserves optional-layer references, inherits widget appearances and signature field types, and keeps soft-mask mattes in the source color space.

The original source revisions and license texts are in the [third-party notices](../../../apps/web/public/licenses/pdf-to-grayscale.txt).
