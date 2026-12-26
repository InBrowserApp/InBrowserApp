## How to compress a file to .gz

Choose a file or drop it inside the dashed box. Compression starts automatically. Compare the sizes and download the result. For example, `access.log` becomes `access.log.gz`. The original file stays untouched.

Gzip is lossless. Decompressing the file restores every byte, including line endings and the original text encoding. The download name keeps the original extension, but this tool does not embed the source filename in the gzip header. To open a `.gz` file, use [Archive Viewer](/tools/archive-viewer/) or run `gunzip access.log.gz` in a terminal.

## When does gzip save space?

Logs, CSV exports, JSON and web assets often contain repeated text. Gzip uses DEFLATE to encode repeated sequences efficiently. If a 10 MB CSV compresses to 2 MB, you save 8 MB, or 80%. A tiny file can grow because gzip adds a header and a trailer. JPEG images, videos and ZIP archives are already compressed and often shrink very little.

Files are processed locally. The browser needs space for the compressed result, so very large files may exceed your device’s available resources.

## Gzip, ZIP or TAR.GZ?

Use gzip when a service asks for a single `.gz` file. To share several files with their names and folders, use [ZIP Creator](/tools/zip-creator/). For a `.tar.gz` file, first bundle the files into a TAR archive, then compress that `.tar` file here. Renaming a ZIP file to `.gz` does not convert it.
