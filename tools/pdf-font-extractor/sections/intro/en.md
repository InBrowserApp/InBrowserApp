## How to extract fonts from a PDF

Choose a PDF to find embedded font programs in page resources and nested forms. Download one file or save multiple files together as a ZIP. The tool reads the PDF locally without installing or rendering its fonts. Only extract or reuse a font when its license and your permissions allow it.

For example, two pages may refer to the same embedded font. You get one file for that shared stream. Separate streams with the same font name get different numbered filenames, so one cannot overwrite the other in the ZIP.

## What does a subset prefix mean?

A name such as `ABCDEF+ExampleSans` suggests the PDF contains a subset. The exporter may have saved just the glyphs needed to display the document. Extracting that data cannot restore missing letters or rebuild the original character mapping. Even a file without a prefix may be incomplete.

- **TrueType and OpenType** files use `.ttf` or `.otf`. A PDF can omit tables required by desktop applications. Inspect a trusted file with the [font file viewer](../font-file-viewer/).
- **CFF and Type 1** programs are saved as raw `.cff` and `.type1` data for specialist tools. These are not converted to OpenType or repackaged as PFB files.

## Why are some fonts missing?

A PDF may refer to fonts on the reader's device, draw letters as paths or store a scan. Type 3 fonts define glyphs with PDF drawing commands and have no separate font file. Check page references and embedding status with the [PDF font checker](../pdf-font-checker/). To copy words instead, use the [PDF text extractor](../pdf-text-extractor/).

The extractor supports uncompressed and Flate-compressed font streams. It skips unsupported encodings and does not open encrypted PDFs. The limits are 32 MiB per PDF, 2,000 pages, 200 distinct font streams and 64 MiB of decoded font data in total.
