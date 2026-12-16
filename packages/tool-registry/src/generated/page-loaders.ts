import type { AstroComponentFactory } from "astro/runtime/server/index.js"

type ToolPageModule = { default: AstroComponentFactory }
type ToolPageLoader = () => Promise<ToolPageModule>

export const toolPageLoaders: Readonly<Record<string, ToolPageLoader>> = {
  "2fa-authenticator": () => import("@tool/2fa-authenticator/page"),
  "3d-model-comparison": () => import("@tool/3d-model-comparison/page"),
  "3d-model-turntable-video": () =>
    import("@tool/3d-model-turntable-video/page"),
  "3d-printing-cost-calculator": () =>
    import("@tool/3d-printing-cost-calculator/page"),
  "3d-section-viewer": () => import("@tool/3d-section-viewer/page"),
  "3mf-part-merge-split": () => import("@tool/3mf-part-merge-split/page"),
  "3mf-to-stl-converter": () => import("@tool/3mf-to-stl-converter/page"),
  "3mf-viewer": () => import("@tool/3mf-viewer/page"),
  "7z-to-zip-converter": () => import("@tool/7z-to-zip-converter/page"),
  "abc-notation-previewer": () => import("@tool/abc-notation-previewer/page"),
  "abc-notation-to-image-converter": () =>
    import("@tool/abc-notation-to-image-converter/page"),
  "abc-notation-to-midi-converter": () =>
    import("@tool/abc-notation-to-midi-converter/page"),
  "abc-notation-to-pdf-converter": () =>
    import("@tool/abc-notation-to-pdf-converter/page"),
  "acid-base-titration-curve": () =>
    import("@tool/acid-base-titration-curve/page"),
  "add-prefix-suffix": () => import("@tool/add-prefix-suffix/page"),
  "adler32-hash-text-or-file": () =>
    import("@tool/adler32-hash-text-or-file/page"),
  "aes-decryptor": () => import("@tool/aes-decryptor/page"),
  "aes-encryptor": () => import("@tool/aes-encryptor/page"),
  "age-file-encryption": () => import("@tool/age-file-encryption/page"),
  "ai-image-upscaler": () => import("@tool/ai-image-upscaler/page"),
  "android-app-bundle-viewer": () =>
    import("@tool/android-app-bundle-viewer/page"),
  "android-r8-retrace": () => import("@tool/android-r8-retrace/page"),
  "animated-avif-converter": () => import("@tool/animated-avif-converter/page"),
  "animated-image-to-mp4": () => import("@tool/animated-image-to-mp4/page"),
  "animated-webp-maker": () => import("@tool/animated-webp-maker/page"),
  "animated-webp-to-apng-converter": () =>
    import("@tool/animated-webp-to-apng-converter/page"),
  "animated-webp-to-gif-converter": () =>
    import("@tool/animated-webp-to-gif-converter/page"),
  "animation-frame-extractor": () =>
    import("@tool/animation-frame-extractor/page"),
  "annotate-pdf": () => import("@tool/annotate-pdf/page"),
  "apk-manifest-viewer": () => import("@tool/apk-manifest-viewer/page"),
  "apk-permission-comparison": () =>
    import("@tool/apk-permission-comparison/page"),
  "apng-compressor": () => import("@tool/apng-compressor/page"),
  "apng-maker": () => import("@tool/apng-maker/page"),
  "apng-to-animated-webp-converter": () =>
    import("@tool/apng-to-animated-webp-converter/page"),
  "apng-to-gif-converter": () => import("@tool/apng-to-gif-converter/page"),
  "app-icon-generator": () => import("@tool/app-icon-generator/page"),
  "archive-viewer": () => import("@tool/archive-viewer/page"),
  "argon2-hash-password": () => import("@tool/argon2-hash-password/page"),
  "argon2-hash-password-verifier": () =>
    import("@tool/argon2-hash-password-verifier/page"),
  "arrow-ipc-viewer": () => import("@tool/arrow-ipc-viewer/page"),
  "ascii-art-generator": () => import("@tool/ascii-art-generator/page"),
  "asciidoc-to-html-converter": () =>
    import("@tool/asciidoc-to-html-converter/page"),
  "asciidoc-to-pdf-converter": () =>
    import("@tool/asciidoc-to-pdf-converter/page"),
  "asciidoc-viewer": () => import("@tool/asciidoc-viewer/page"),
  "aspect-ratio-calculator": () => import("@tool/aspect-ratio-calculator/page"),
  "ass-subtitle-preview": () => import("@tool/ass-subtitle-preview/page"),
  "audio-converter": () => import("@tool/audio-converter/page"),
  "audio-file-player": () => import("@tool/audio-file-player/page"),
  "audio-loudness-normalizer": () =>
    import("@tool/audio-loudness-normalizer/page"),
  "audio-noise-reduction": () => import("@tool/audio-noise-reduction/page"),
  "audio-pitch-analyzer": () => import("@tool/audio-pitch-analyzer/page"),
  "audio-recorder": () => import("@tool/audio-recorder/page"),
  "audio-silence-remover": () => import("@tool/audio-silence-remover/page"),
  "audio-spectrogram": () => import("@tool/audio-spectrogram/page"),
  "audio-spectrum-analyzer": () => import("@tool/audio-spectrum-analyzer/page"),
  "audio-speed-changer": () => import("@tool/audio-speed-changer/page"),
  "audio-test-signal-generator": () =>
    import("@tool/audio-test-signal-generator/page"),
  "audio-to-text": () => import("@tool/audio-to-text/page"),
  "audio-trimmer-merger": () => import("@tool/audio-trimmer-merger/page"),
  "audio-video-sync-test": () => import("@tool/audio-video-sync-test/page"),
  "azw3-to-pdf-converter": () => import("@tool/azw3-to-pdf-converter/page"),
  "barcode-generator": () => import("@tool/barcode-generator/page"),
  "barcode-reader": () => import("@tool/barcode-reader/page"),
  "base16-decoder": () => import("@tool/base16-decoder/page"),
  "base16-encoder": () => import("@tool/base16-encoder/page"),
  "base32-decoder": () => import("@tool/base32-decoder/page"),
  "base32-encoder": () => import("@tool/base32-encoder/page"),
  "base58-decoder": () => import("@tool/base58-decoder/page"),
  "base58-encoder": () => import("@tool/base58-encoder/page"),
  "base64-encoder-decoder": () => import("@tool/base64-encoder-decoder/page"),
  "base85-decoder": () => import("@tool/base85-decoder/page"),
  "base85-encoder": () => import("@tool/base85-encoder/page"),
  "basic-auth-decoder": () => import("@tool/basic-auth-decoder/page"),
  "basic-auth-generator": () => import("@tool/basic-auth-generator/page"),
  "basketball-tactics-board": () =>
    import("@tool/basketball-tactics-board/page"),
  "batch-file-renamer": () => import("@tool/batch-file-renamer/page"),
  "batch-image-converter": () => import("@tool/batch-image-converter/page"),
  "bcrypt-hash-password": () => import("@tool/bcrypt-hash-password/page"),
  "bcrypt-hash-password-verifier": () =>
    import("@tool/bcrypt-hash-password-verifier/page"),
  "bibliography-converter": () => import("@tool/bibliography-converter/page"),
  "bic-swift-validator": () => import("@tool/bic-swift-validator/page"),
  "bilingual-subtitle-merger": () =>
    import("@tool/bilingual-subtitle-merger/page"),
  "bill-splitter": () => import("@tool/bill-splitter/page"),
  "bin-cue-player": () => import("@tool/bin-cue-player/page"),
  "bin-cue-to-iso-converter": () =>
    import("@tool/bin-cue-to-iso-converter/page"),
  "bin-cue-viewer": () => import("@tool/bin-cue-viewer/page"),
  "binary-file-comparison": () => import("@tool/binary-file-comparison/page"),
  "binary-plist-json-converter": () =>
    import("@tool/binary-plist-json-converter/page"),
  "bip39-mnemonic-generator": () =>
    import("@tool/bip39-mnemonic-generator/page"),
  "blake2b-hash-text-or-file": () =>
    import("@tool/blake2b-hash-text-or-file/page"),
  "blake2s-hash-text-or-file": () =>
    import("@tool/blake2s-hash-text-or-file/page"),
  "blake3-hash-text-or-file": () =>
    import("@tool/blake3-hash-text-or-file/page"),
  "bluetooth-le-explorer": () => import("@tool/bluetooth-le-explorer/page"),
  "borehole-log-generator": () => import("@tool/borehole-log-generator/page"),
  "bpm-detector": () => import("@tool/bpm-detector/page"),
  "bpmn-editor": () => import("@tool/bpmn-editor/page"),
  "bpmn-to-pdf-converter": () => import("@tool/bpmn-to-pdf-converter/page"),
  "bpmn-viewer": () => import("@tool/bpmn-viewer/page"),
  "break-even-calculator": () => import("@tool/break-even-calculator/page"),
  "bridge-hand-editor": () => import("@tool/bridge-hand-editor/page"),
  "browser-media-codec-test": () =>
    import("@tool/browser-media-codec-test/page"),
  "bulk-barcode-label-generator": () =>
    import("@tool/bulk-barcode-label-generator/page"),
  "bulk-barcode-scanner": () => import("@tool/bulk-barcode-scanner/page"),
  "burn-subtitles-into-video": () =>
    import("@tool/burn-subtitles-into-video/page"),
  "business-days-calculator": () =>
    import("@tool/business-days-calculator/page"),
  "bvh-viewer": () => import("@tool/bvh-viewer/page"),
  "cad-measurement": () => import("@tool/cad-measurement/page"),
  "cagr-calculator": () => import("@tool/cagr-calculator/page"),
  "caj-to-pdf-converter": () => import("@tool/caj-to-pdf-converter/page"),
  "caj-viewer": () => import("@tool/caj-viewer/page"),
  camera: () => import("@tool/camera/page"),
  "capo-chord-transposer": () => import("@tool/capo-chord-transposer/page"),
  "case-converter": () => import("@tool/case-converter/page"),
  "cb7-reader": () => import("@tool/cb7-reader/page"),
  "cb7-to-pdf-converter": () => import("@tool/cb7-to-pdf-converter/page"),
  "cbor-messagepack-converter": () =>
    import("@tool/cbor-messagepack-converter/page"),
  "cbr-reader": () => import("@tool/cbr-reader/page"),
  "cbr-to-cbz-converter": () => import("@tool/cbr-to-cbz-converter/page"),
  "cbr-to-pdf-converter": () => import("@tool/cbr-to-pdf-converter/page"),
  "cbz-reader": () => import("@tool/cbz-reader/page"),
  "cbz-to-epub-converter": () => import("@tool/cbz-to-epub-converter/page"),
  "cbz-to-pdf-converter": () => import("@tool/cbz-to-pdf-converter/page"),
  "certificate-public-key-parser": () =>
    import("@tool/certificate-public-key-parser/page"),
  "chd-to-bin-cue-converter": () =>
    import("@tool/chd-to-bin-cue-converter/page"),
  "chemical-equation-balancer": () =>
    import("@tool/chemical-equation-balancer/page"),
  "chemical-equation-editor": () =>
    import("@tool/chemical-equation-editor/page"),
  "chemical-structure-editor": () =>
    import("@tool/chemical-structure-editor/page"),
  "chemistry-lab-diagram-maker": () =>
    import("@tool/chemistry-lab-diagram-maker/page"),
  "chess-board-editor": () => import("@tool/chess-board-editor/page"),
  "chinese-handwriting-worksheet-generator": () =>
    import("@tool/chinese-handwriting-worksheet-generator/page"),
  "chinese-lunar-calendar-converter": () =>
    import("@tool/chinese-lunar-calendar-converter/page"),
  "chinese-text-converter": () => import("@tool/chinese-text-converter/page"),
  "chinese-text-formatter": () => import("@tool/chinese-text-formatter/page"),
  "chinese-to-pinyin": () => import("@tool/chinese-to-pinyin/page"),
  "chinese-uppercase-number-converter": () =>
    import("@tool/chinese-uppercase-number-converter/page"),
  "chm-to-pdf-converter": () => import("@tool/chm-to-pdf-converter/page"),
  "chm-viewer": () => import("@tool/chm-viewer/page"),
  "chmod-calculator": () => import("@tool/chmod-calculator/page"),
  "chord-progression-builder": () =>
    import("@tool/chord-progression-builder/page"),
  "chromatic-tuner": () => import("@tool/chromatic-tuner/page"),
  "chrome-netlog-viewer": () => import("@tool/chrome-netlog-viewer/page"),
  "cidr-parser": () => import("@tool/cidr-parser/page"),
  "cidrs-merger-excluder": () => import("@tool/cidrs-merger-excluder/page"),
  "circle-calculator": () => import("@tool/circle-calculator/page"),
  "cityhash64-hash-text-or-file": () =>
    import("@tool/cityhash64-hash-text-or-file/page"),
  "code-minifier": () => import("@tool/code-minifier/page"),
  "code-screenshot-generator": () =>
    import("@tool/code-screenshot-generator/page"),
  "color-blindness-simulator": () =>
    import("@tool/color-blindness-simulator/page"),
  "color-contrast-checker": () => import("@tool/color-contrast-checker/page"),
  "color-contrast-matrix": () => import("@tool/color-contrast-matrix/page"),
  "color-converter": () => import("@tool/color-converter/page"),
  "color-palette-generator": () => import("@tool/color-palette-generator/page"),
  "color-picker": () => import("@tool/color-picker/page"),
  "comic-image-extractor": () => import("@tool/comic-image-extractor/page"),
  "compare-excel-csv": () => import("@tool/compare-excel-csv/page"),
  "compare-excel-workbooks": () => import("@tool/compare-excel-workbooks/page"),
  "compare-pdf": () => import("@tool/compare-pdf/page"),
  "compare-word-documents": () => import("@tool/compare-word-documents/page"),
  "compound-interest-calculator": () =>
    import("@tool/compound-interest-calculator/page"),
  "cookie-parser": () => import("@tool/cookie-parser/page"),
  "countdown-to-date": () => import("@tool/countdown-to-date/page"),
  "crc-checksum-calculator": () => import("@tool/crc-checksum-calculator/page"),
  "create-fillable-pdf": () => import("@tool/create-fillable-pdf/page"),
  "credit-card-validator": () => import("@tool/credit-card-validator/page"),
  "cron-expression-generator": () =>
    import("@tool/cron-expression-generator/page"),
  "cron-expression-parser": () => import("@tool/cron-expression-parser/page"),
  "crop-pdf": () => import("@tool/crop-pdf/page"),
  "cross-stitch-pattern-maker": () =>
    import("@tool/cross-stitch-pattern-maker/page"),
  "crystal-unit-cell-viewer": () =>
    import("@tool/crystal-unit-cell-viewer/page"),
  "csr-generator": () => import("@tool/csr-generator/page"),
  "css-border-radius-generator": () =>
    import("@tool/css-border-radius-generator/page"),
  "css-box-shadow-generator": () =>
    import("@tool/css-box-shadow-generator/page"),
  "css-clamp-calculator": () => import("@tool/css-clamp-calculator/page"),
  "css-cubic-bezier-generator": () =>
    import("@tool/css-cubic-bezier-generator/page"),
  "css-flexbox-generator": () => import("@tool/css-flexbox-generator/page"),
  "css-gradient-generator": () => import("@tool/css-gradient-generator/page"),
  "css-grid-generator": () => import("@tool/css-grid-generator/page"),
  "css-specificity-calculator": () =>
    import("@tool/css-specificity-calculator/page"),
  "csv-editor": () => import("@tool/csv-editor/page"),
  "csv-excel-coordinate-map": () =>
    import("@tool/csv-excel-coordinate-map/page"),
  "csv-excel-to-sqlite": () => import("@tool/csv-excel-to-sqlite/page"),
  "csv-random-sampler": () => import("@tool/csv-random-sampler/page"),
  "csv-splitter": () => import("@tool/csv-splitter/page"),
  "csv-to-json-converter": () => import("@tool/csv-to-json-converter/page"),
  "csv-to-ofx-converter": () => import("@tool/csv-to-ofx-converter/page"),
  "csv-to-parquet-converter": () =>
    import("@tool/csv-to-parquet-converter/page"),
  "csv-to-sql-insert-converter": () =>
    import("@tool/csv-to-sql-insert-converter/page"),
  "csv-to-xlsx-converter": () => import("@tool/csv-to-xlsx-converter/page"),
  "csv-transposer": () => import("@tool/csv-transposer/page"),
  "cue-audio-splitter": () => import("@tool/cue-audio-splitter/page"),
  "cuid2-generator": () => import("@tool/cuid2-generator/page"),
  "curl-converter": () => import("@tool/curl-converter/page"),
  "current-network-time": () => import("@tool/current-network-time/page"),
  "cut-list-optimizer": () => import("@tool/cut-list-optimizer/page"),
  "data-uri-to-file-converter": () =>
    import("@tool/data-uri-to-file-converter/page"),
  "date-age-calculator": () => import("@tool/date-age-calculator/page"),
  "dc-circuit-lab": () => import("@tool/dc-circuit-lab/page"),
  "dcp-package-checker": () => import("@tool/dcp-package-checker/page"),
  "dds-ktx2-viewer": () => import("@tool/dds-ktx2-viewer/page"),
  "dead-pixel-test": () => import("@tool/dead-pixel-test/page"),
  "delta-e-2000-calculator": () => import("@tool/delta-e-2000-calculator/page"),
  "dem-elevation-profile": () => import("@tool/dem-elevation-profile/page"),
  "dependency-tree-editor": () => import("@tool/dependency-tree-editor/page"),
  "depth-of-field-simulator": () =>
    import("@tool/depth-of-field-simulator/page"),
  "device-information": () => import("@tool/device-information/page"),
  "dicom-viewer": () => import("@tool/dicom-viewer/page"),
  "discount-calculator": () => import("@tool/discount-calculator/page"),
  "djvu-to-pdf-converter": () => import("@tool/djvu-to-pdf-converter/page"),
  "djvu-viewer": () => import("@tool/djvu-viewer/page"),
  "dmarc-record-generator": () => import("@tool/dmarc-record-generator/page"),
  "dmarc-report-viewer": () => import("@tool/dmarc-report-viewer/page"),
  "dms-coordinate-converter": () =>
    import("@tool/dms-coordinate-converter/page"),
  "dns-lookup": () => import("@tool/dns-lookup/page"),
  "dns-zone-file-parser": () => import("@tool/dns-zone-file-parser/page"),
  "dnslink-generator-checker": () =>
    import("@tool/dnslink-generator-checker/page"),
  "doc-to-docx-converter": () => import("@tool/doc-to-docx-converter/page"),
  "docker-compose-validator": () =>
    import("@tool/docker-compose-validator/page"),
  "docker-run-to-compose-converter": () =>
    import("@tool/docker-run-to-compose-converter/page"),
  "dockerfile-checker": () => import("@tool/dockerfile-checker/page"),
  "docx-to-epub-converter": () => import("@tool/docx-to-epub-converter/page"),
  "docx-to-markdown-converter": () =>
    import("@tool/docx-to-markdown-converter/page"),
  "download-time-calculator": () =>
    import("@tool/download-time-calculator/page"),
  "drum-machine": () => import("@tool/drum-machine/page"),
  "duplicate-file-finder": () => import("@tool/duplicate-file-finder/page"),
  "duration-calculator": () => import("@tool/duration-calculator/page"),
  "dwg-to-dxf-converter": () => import("@tool/dwg-to-dxf-converter/page"),
  "dwg-to-pdf-converter": () => import("@tool/dwg-to-pdf-converter/page"),
  "dwg-to-svg-converter": () => import("@tool/dwg-to-svg-converter/page"),
  "dwg-viewer": () => import("@tool/dwg-viewer/page"),
  "dxf-drawing-comparison": () => import("@tool/dxf-drawing-comparison/page"),
  "dxf-to-pdf-converter": () => import("@tool/dxf-to-pdf-converter/page"),
  "dxf-to-svg-converter": () => import("@tool/dxf-to-svg-converter/page"),
  "dxf-viewer": () => import("@tool/dxf-viewer/page"),
  "dynamic-geometry": () => import("@tool/dynamic-geometry/page"),
  "e-invoice-viewer": () => import("@tool/e-invoice-viewer/page"),
  "ebook-text-html-export": () => import("@tool/ebook-text-html-export/page"),
  "edit-list-to-csv": () => import("@tool/edit-list-to-csv/page"),
  "electricity-cost-calculator": () =>
    import("@tool/electricity-cost-calculator/page"),
  "email-attachment-extractor": () =>
    import("@tool/email-attachment-extractor/page"),
  "email-content-export": () => import("@tool/email-content-export/page"),
  "email-extractor": () => import("@tool/email-extractor/page"),
  "email-header-analyzer": () => import("@tool/email-header-analyzer/page"),
  "email-to-pdf-converter": () => import("@tool/email-to-pdf-converter/page"),
  "email-validator": () => import("@tool/email-validator/page"),
  "email-viewer": () => import("@tool/email-viewer/page"),
  "embroidery-file-viewer": () => import("@tool/embroidery-file-viewer/page"),
  "eml-to-mbox-converter": () => import("@tool/eml-to-mbox-converter/page"),
  "emoji-picker": () => import("@tool/emoji-picker/page"),
  "env-converter": () => import("@tool/env-converter/page"),
  "epsg-coordinate-transformer": () =>
    import("@tool/epsg-coordinate-transformer/page"),
  "epub-metadata-editor": () => import("@tool/epub-metadata-editor/page"),
  "epub-reader": () => import("@tool/epub-reader/page"),
  "epub-to-kepub-converter": () => import("@tool/epub-to-kepub-converter/page"),
  "epub-to-pdf-converter": () => import("@tool/epub-to-pdf-converter/page"),
  "epub-to-word-converter": () => import("@tool/epub-to-word-converter/page"),
  "epub-validator": () => import("@tool/epub-validator/page"),
  "equation-editor": () => import("@tool/equation-editor/page"),
  "er-diagram-editor": () => import("@tool/er-diagram-editor/page"),
  "error-bar-graph-maker": () => import("@tool/error-bar-graph-maker/page"),
  "eu-vat-number-validator": () => import("@tool/eu-vat-number-validator/page"),
  "excel-to-ofx-converter": () => import("@tool/excel-to-ofx-converter/page"),
  "excel-workbook-splitter": () => import("@tool/excel-workbook-splitter/page"),
  "exif-viewer": () => import("@tool/exif-viewer/page"),
  "exposure-triangle-practice": () =>
    import("@tool/exposure-triangle-practice/page"),
  "extract-pdf-attachments": () => import("@tool/extract-pdf-attachments/page"),
  "extract-pdf-tables": () => import("@tool/extract-pdf-tables/page"),
  "fatturapa-xml-viewer": () => import("@tool/fatturapa-xml-viewer/page"),
  "favicon-assets-generator": () =>
    import("@tool/favicon-assets-generator/page"),
  "fb2-reader": () => import("@tool/fb2-reader/page"),
  "fb2-to-epub-converter": () => import("@tool/fb2-to-epub-converter/page"),
  "fb2-to-pdf-converter": () => import("@tool/fb2-to-pdf-converter/page"),
  "fbx-viewer": () => import("@tool/fbx-viewer/page"),
  "file-checksum-verifier": () => import("@tool/file-checksum-verifier/page"),
  "file-splitter-joiner": () => import("@tool/file-splitter-joiner/page"),
  "file-to-data-uri-converter": () =>
    import("@tool/file-to-data-uri-converter/page"),
  "file-type-detector": () => import("@tool/file-type-detector/page"),
  "filecoin-address-converter": () =>
    import("@tool/filecoin-address-converter/page"),
  "filecoin-deal-lookup": () => import("@tool/filecoin-deal-lookup/page"),
  "filecoin-piece-cid-calculator": () =>
    import("@tool/filecoin-piece-cid-calculator/page"),
  "filecoin-storage-cost-calculator": () =>
    import("@tool/filecoin-storage-cost-calculator/page"),
  "final-grade-calculator": () => import("@tool/final-grade-calculator/page"),
  "finger-joint-box-generator": () =>
    import("@tool/finger-joint-box-generator/page"),
  "fit-viewer": () => import("@tool/fit-viewer/page"),
  "fits-viewer": () => import("@tool/fits-viewer/page"),
  "floor-plan-measurement": () => import("@tool/floor-plan-measurement/page"),
  "floppy-disk-image-viewer": () =>
    import("@tool/floppy-disk-image-viewer/page"),
  "focal-length-simulator": () => import("@tool/focal-length-simulator/page"),
  "folder-compare": () => import("@tool/folder-compare/page"),
  "font-file-viewer": () => import("@tool/font-file-viewer/page"),
  "font-glyph-checker": () => import("@tool/font-glyph-checker/page"),
  "font-subset-generator": () => import("@tool/font-subset-generator/page"),
  "font-to-woff2": () => import("@tool/font-to-woff2/page"),
  "football-tactics-board": () => import("@tool/football-tactics-board/page"),
  "fourier-waveform-synthesizer": () =>
    import("@tool/fourier-waveform-synthesizer/page"),
  "fraction-calculator": () => import("@tool/fraction-calculator/page"),
  "fuel-cost-calculator": () => import("@tool/fuel-cost-calculator/page"),
  "fuse-bead-pattern-maker": () => import("@tool/fuse-bead-pattern-maker/page"),
  "gamepad-tester": () => import("@tool/gamepad-tester/page"),
  "gcd-lcm-calculator": () => import("@tool/gcd-lcm-calculator/page"),
  "gcode-comparison": () => import("@tool/gcode-comparison/page"),
  "gcode-viewer": () => import("@tool/gcode-viewer/page"),
  "geojson-geometry-editor": () => import("@tool/geojson-geometry-editor/page"),
  "geojson-reprojector": () => import("@tool/geojson-reprojector/page"),
  "geojson-simplifier": () => import("@tool/geojson-simplifier/page"),
  "geojson-to-csv-converter": () =>
    import("@tool/geojson-to-csv-converter/page"),
  "geojson-validator": () => import("@tool/geojson-validator/page"),
  "geojson-viewer": () => import("@tool/geojson-viewer/page"),
  "geopackage-geojson-converter": () =>
    import("@tool/geopackage-geojson-converter/page"),
  "geopackage-viewer": () => import("@tool/geopackage-viewer/page"),
  "geotiff-cropper": () => import("@tool/geotiff-cropper/page"),
  "geotiff-viewer": () => import("@tool/geotiff-viewer/page"),
  "gerber-viewer": () => import("@tool/gerber-viewer/page"),
  "gguf-viewer": () => import("@tool/gguf-viewer/page"),
  "gif-compressor": () => import("@tool/gif-compressor/page"),
  "gif-maker": () => import("@tool/gif-maker/page"),
  "gif-to-animated-webp-converter": () =>
    import("@tool/gif-to-animated-webp-converter/page"),
  "gif-to-apng-converter": () => import("@tool/gif-to-apng-converter/page"),
  "git-patch-viewer": () => import("@tool/git-patch-viewer/page"),
  "github-actions-workflow-validator": () =>
    import("@tool/github-actions-workflow-validator/page"),
  "gitignore-generator": () => import("@tool/gitignore-generator/page"),
  "glb-compressor": () => import("@tool/glb-compressor/page"),
  "glb-to-gltf-converter": () => import("@tool/glb-to-gltf-converter/page"),
  "gltf-to-glb-converter": () => import("@tool/gltf-to-glb-converter/page"),
  "gltf-viewer": () => import("@tool/gltf-viewer/page"),
  "go-sgf-editor": () => import("@tool/go-sgf-editor/page"),
  "google-shopping-feed-validator": () =>
    import("@tool/google-shopping-feed-validator/page"),
  "gpu-information": () => import("@tool/gpu-information/page"),
  "gpx-kml-converter": () => import("@tool/gpx-kml-converter/page"),
  "gpx-time-shifter": () => import("@tool/gpx-time-shifter/page"),
  "gpx-to-csv-converter": () => import("@tool/gpx-to-csv-converter/page"),
  "gpx-to-geojson-converter": () =>
    import("@tool/gpx-to-geojson-converter/page"),
  "gpx-track-merge-split": () => import("@tool/gpx-track-merge-split/page"),
  "gpx-track-trimmer": () => import("@tool/gpx-track-trimmer/page"),
  "gpx-viewer": () => import("@tool/gpx-viewer/page"),
  "graph-paper-generator": () => import("@tool/graph-paper-generator/page"),
  "graphql-schema-explorer": () => import("@tool/graphql-schema-explorer/page"),
  "graphviz-dot-previewer": () => import("@tool/graphviz-dot-previewer/page"),
  "gross-margin-markup-calculator": () =>
    import("@tool/gross-margin-markup-calculator/page"),
  "gs1-barcode-parser": () => import("@tool/gs1-barcode-parser/page"),
  "gtfs-viewer": () => import("@tool/gtfs-viewer/page"),
  "guitar-chord-finder": () => import("@tool/guitar-chord-finder/page"),
  "guitar-pro-viewer": () => import("@tool/guitar-pro-viewer/page"),
  "guitar-tab-editor": () => import("@tool/guitar-tab-editor/page"),
  "har-analyzer": () => import("@tool/har-analyzer/page"),
  "har-compare": () => import("@tool/har-compare/page"),
  "har-sanitizer": () => import("@tool/har-sanitizer/page"),
  "hdf5-viewer": () => import("@tool/hdf5-viewer/page"),
  "hdr-image-viewer": () => import("@tool/hdr-image-viewer/page"),
  "hex-editor": () => import("@tool/hex-editor/page"),
  "hid-report-viewer": () => import("@tool/hid-report-viewer/page"),
  "highwayhash-hash-text-or-file": () =>
    import("@tool/highwayhash-hash-text-or-file/page"),
  "hmac-generator": () => import("@tool/hmac-generator/page"),
  "hourly-to-salary-calculator": () =>
    import("@tool/hourly-to-salary-calculator/page"),
  "hreflang-checker": () => import("@tool/hreflang-checker/page"),
  "html-color-names": () => import("@tool/html-color-names/page"),
  "html-entity-encoder-decoder": () =>
    import("@tool/html-entity-encoder-decoder/page"),
  "html-to-markdown-converter": () =>
    import("@tool/html-to-markdown-converter/page"),
  "html-to-pdf-converter": () => import("@tool/html-to-pdf-converter/page"),
  "html-to-png-converter": () => import("@tool/html-to-png-converter/page"),
  "html-viewer": () => import("@tool/html-viewer/page"),
  "http-cache-header-analyzer": () =>
    import("@tool/http-cache-header-analyzer/page"),
  "http-status-code-lookup": () => import("@tool/http-status-code-lookup/page"),
  "hwp-text-extractor": () => import("@tool/hwp-text-extractor/page"),
  "hwp-to-image-converter": () => import("@tool/hwp-to-image-converter/page"),
  "hwp-to-pdf-converter": () => import("@tool/hwp-to-pdf-converter/page"),
  "hwp-viewer": () => import("@tool/hwp-viewer/page"),
  "iban-validator": () => import("@tool/iban-validator/page"),
  "ical-event-generator": () => import("@tool/ical-event-generator/page"),
  "ics-calendar-viewer": () => import("@tool/ics-calendar-viewer/page"),
  "ics-csv-converter": () => import("@tool/ics-csv-converter/page"),
  "ics-merger": () => import("@tool/ics-merger/page"),
  "id-photo-maker": () => import("@tool/id-photo-maker/page"),
  "ifc-viewer": () => import("@tool/ifc-viewer/page"),
  "iges-to-step-converter": () => import("@tool/iges-to-step-converter/page"),
  "iges-viewer": () => import("@tool/iges-viewer/page"),
  "image-background-remover": () =>
    import("@tool/image-background-remover/page"),
  "image-combiner": () => import("@tool/image-combiner/page"),
  "image-comparator": () => import("@tool/image-comparator/page"),
  "image-cropper": () => import("@tool/image-cropper/page"),
  "image-dpi-changer": () => import("@tool/image-dpi-changer/page"),
  "image-histogram": () => import("@tool/image-histogram/page"),
  "image-metadata-cleaner": () => import("@tool/image-metadata-cleaner/page"),
  "image-palette-extractor": () => import("@tool/image-palette-extractor/page"),
  "image-perspective-corrector": () =>
    import("@tool/image-perspective-corrector/page"),
  "image-redactor": () => import("@tool/image-redactor/page"),
  "image-resizer": () => import("@tool/image-resizer/page"),
  "image-size-compressor": () => import("@tool/image-size-compressor/page"),
  "image-to-ascii-art": () => import("@tool/image-to-ascii-art/page"),
  "image-to-avif-converter": () => import("@tool/image-to-avif-converter/page"),
  "image-to-excel-converter": () =>
    import("@tool/image-to-excel-converter/page"),
  "image-to-ico": () => import("@tool/image-to-ico/page"),
  "image-to-jpg-converter": () => import("@tool/image-to-jpg-converter/page"),
  "image-to-pdf-converter": () => import("@tool/image-to-pdf-converter/page"),
  "image-to-png-converter": () => import("@tool/image-to-png-converter/page"),
  "image-to-text-converter": () => import("@tool/image-to-text-converter/page"),
  "image-to-webp-converter": () => import("@tool/image-to-webp-converter/page"),
  "image-vectorizer": () => import("@tool/image-vectorizer/page"),
  "image-viewer": () => import("@tool/image-viewer/page"),
  "image-watermark": () => import("@tool/image-watermark/page"),
  "images-to-cbz-converter": () => import("@tool/images-to-cbz-converter/page"),
  "imei-validator": () => import("@tool/imei-validator/page"),
  "intel-hex-to-bin": () => import("@tool/intel-hex-to-bin/page"),
  "invoice-receipt-generator": () =>
    import("@tool/invoice-receipt-generator/page"),
  "ios-provisioning-profile-viewer": () =>
    import("@tool/ios-provisioning-profile-viewer/page"),
  "ip-cidr-normalizer": () => import("@tool/ip-cidr-normalizer/page"),
  "ip-info-lookup": () => import("@tool/ip-info-lookup/page"),
  "ip-range-to-cidr-converter": () =>
    import("@tool/ip-range-to-cidr-converter/page"),
  "ipa-keyboard": () => import("@tool/ipa-keyboard/page"),
  "ipa-metadata-viewer": () => import("@tool/ipa-metadata-viewer/page"),
  "ipfs-car-builder": () => import("@tool/ipfs-car-builder/page"),
  "ipfs-car-extractor": () => import("@tool/ipfs-car-extractor/page"),
  "ipfs-cid-calculator": () => import("@tool/ipfs-cid-calculator/page"),
  "ipfs-downloader": () => import("@tool/ipfs-downloader/page"),
  "ipfs-folder-diff": () => import("@tool/ipfs-folder-diff/page"),
  "ipv6-address-to-mac-address-converter": () =>
    import("@tool/ipv6-address-to-mac-address-converter/page"),
  "ipv6-ula-generator": () => import("@tool/ipv6-ula-generator/page"),
  "ipynb-to-pdf-converter": () => import("@tool/ipynb-to-pdf-converter/page"),
  "isbn-validator": () => import("@tool/isbn-validator/page"),
  "iso-viewer": () => import("@tool/iso-viewer/page"),
  "iso-week-number-calculator": () =>
    import("@tool/iso-week-number-calculator/page"),
  "isz-to-iso-converter": () => import("@tool/isz-to-iso-converter/page"),
  "jmespath-tester": () => import("@tool/jmespath-tester/page"),
  "join-csv-files": () => import("@tool/join-csv-files/page"),
  "json-diff-path": () => import("@tool/json-diff-path/page"),
  "json-formatter": () => import("@tool/json-formatter/page"),
  "json-jsonl-converter": () => import("@tool/json-jsonl-converter/page"),
  "json-ld-generator": () => import("@tool/json-ld-generator/page"),
  "json-patch-applier": () => import("@tool/json-patch-applier/page"),
  "json-redactor": () => import("@tool/json-redactor/page"),
  "json-repair": () => import("@tool/json-repair/page"),
  "json-schema-diff": () => import("@tool/json-schema-diff/page"),
  "json-schema-example-generator": () =>
    import("@tool/json-schema-example-generator/page"),
  "json-schema-generator": () => import("@tool/json-schema-generator/page"),
  "json-schema-validator": () => import("@tool/json-schema-validator/page"),
  "json-string-escape-unescape": () =>
    import("@tool/json-string-escape-unescape/page"),
  "json-to-csv-converter": () => import("@tool/json-to-csv-converter/page"),
  "json-to-excel-converter": () => import("@tool/json-to-excel-converter/page"),
  "json-to-toml-converter": () => import("@tool/json-to-toml-converter/page"),
  "json-to-typescript-zod": () => import("@tool/json-to-typescript-zod/page"),
  "json-to-xml-converter": () => import("@tool/json-to-xml-converter/page"),
  "json-to-yaml-converter": () => import("@tool/json-to-yaml-converter/page"),
  "jsonl-to-csv-converter": () => import("@tool/jsonl-to-csv-converter/page"),
  "jsonl-viewer": () => import("@tool/jsonl-viewer/page"),
  "jsonpath-tester": () => import("@tool/jsonpath-tester/page"),
  "jwk-pem-converter": () => import("@tool/jwk-pem-converter/page"),
  "jwt-decoder-verifier": () => import("@tool/jwt-decoder-verifier/page"),
  "jwt-signer": () => import("@tool/jwt-signer/page"),
  "kana-flashcard-generator": () =>
    import("@tool/kana-flashcard-generator/page"),
  "kana-romaji-converter": () => import("@tool/kana-romaji-converter/page"),
  "karnaugh-map-solver": () => import("@tool/karnaugh-map-solver/page"),
  "keccak-hash-text-or-file": () =>
    import("@tool/keccak-hash-text-or-file/page"),
  "keyboard-tester": () => import("@tool/keyboard-tester/page"),
  "kicad-viewer": () => import("@tool/kicad-viewer/page"),
  "kml-geojson-converter": () => import("@tool/kml-geojson-converter/page"),
  "kml-kmz-converter": () => import("@tool/kml-kmz-converter/page"),
  "kml-viewer": () => import("@tool/kml-viewer/page"),
  "knitting-crochet-chart-maker": () =>
    import("@tool/knitting-crochet-chart-maker/page"),
  "korean-romanization": () => import("@tool/korean-romanization/page"),
  "kra-viewer": () => import("@tool/kra-viewer/page"),
  "ksuid-generator": () => import("@tool/ksuid-generator/page"),
  "kubernetes-yaml-validator": () =>
    import("@tool/kubernetes-yaml-validator/page"),
  "las-laz-point-cloud-thinner": () =>
    import("@tool/las-laz-point-cloud-thinner/page"),
  "las-laz-viewer": () => import("@tool/las-laz-viewer/page"),
  "laser-cut-file-checker": () => import("@tool/laser-cut-file-checker/page"),
  "latex-previewer": () => import("@tool/latex-previewer/page"),
  "latex-to-mathml-converter": () =>
    import("@tool/latex-to-mathml-converter/page"),
  "legacy-motorola-system-key-generator": () =>
    import("@tool/legacy-motorola-system-key-generator/page"),
  "lighting-diagram-editor": () => import("@tool/lighting-diagram-editor/page"),
  "line-animated-sticker-checker": () =>
    import("@tool/line-animated-sticker-checker/page"),
  "linear-regression-calculator": () =>
    import("@tool/linear-regression-calculator/page"),
  "list-comparer": () => import("@tool/list-comparer/page"),
  "list-randomizer": () => import("@tool/list-randomizer/page"),
  "lithophane-maker": () => import("@tool/lithophane-maker/page"),
  "loan-amortization-calculator": () =>
    import("@tool/loan-amortization-calculator/page"),
  "local-font-book": () => import("@tool/local-font-book/page"),
  "local-network-file-transfer": () =>
    import("@tool/local-network-file-transfer/page"),
  "logic-circuit-simulator": () => import("@tool/logic-circuit-simulator/page"),
  "lorem-ipsum-generator": () => import("@tool/lorem-ipsum-generator/page"),
  "lossless-audio-converter": () =>
    import("@tool/lossless-audio-converter/page"),
  "ltspice-raw-viewer": () => import("@tool/ltspice-raw-viewer/page"),
  "lut-preview": () => import("@tool/lut-preview/page"),
  "mac-address-block-lookup": () =>
    import("@tool/mac-address-block-lookup/page"),
  "mac-address-lookup": () => import("@tool/mac-address-lookup/page"),
  "mac-address-to-ipv6-link-local-address-converter": () =>
    import("@tool/mac-address-to-ipv6-link-local-address-converter/page"),
  "mac-address-vendor-lookup": () =>
    import("@tool/mac-address-vendor-lookup/page"),
  "mac-to-ipv6-eui-64-converter": () =>
    import("@tool/mac-to-ipv6-eui-64-converter/page"),
  "magnet-link-viewer": () => import("@tool/magnet-link-viewer/page"),
  "mailing-label-printer": () => import("@tool/mailing-label-printer/page"),
  "markdown-html-to-epub-converter": () =>
    import("@tool/markdown-html-to-epub-converter/page"),
  "markdown-local-link-checker": () =>
    import("@tool/markdown-local-link-checker/page"),
  "markdown-previewer": () => import("@tool/markdown-previewer/page"),
  "markdown-table-editor": () => import("@tool/markdown-table-editor/page"),
  "markdown-to-html-converter": () =>
    import("@tool/markdown-to-html-converter/page"),
  "markdown-to-pdf-converter": () =>
    import("@tool/markdown-to-pdf-converter/page"),
  "markdown-to-text-converter": () =>
    import("@tool/markdown-to-text-converter/page"),
  "markdown-to-word-converter": () =>
    import("@tool/markdown-to-word-converter/page"),
  "markdown-toc-generator": () => import("@tool/markdown-toc-generator/page"),
  "matrix-calculator": () => import("@tool/matrix-calculator/page"),
  "mbox-to-eml-converter": () => import("@tool/mbox-to-eml-converter/page"),
  "mbox-viewer": () => import("@tool/mbox-viewer/page"),
  "mbtiles-to-pmtiles-converter": () =>
    import("@tool/mbtiles-to-pmtiles-converter/page"),
  "mbtiles-viewer": () => import("@tool/mbtiles-viewer/page"),
  "md4-hash-text-or-file": () => import("@tool/md4-hash-text-or-file/page"),
  "md5-hash-text-or-file": () => import("@tool/md5-hash-text-or-file/page"),
  "mdf-to-iso-converter": () => import("@tool/mdf-to-iso-converter/page"),
  "mdf-viewer": () => import("@tool/mdf-viewer/page"),
  "media-info-viewer": () => import("@tool/media-info-viewer/page"),
  "meeting-time-planner": () => import("@tool/meeting-time-planner/page"),
  "merge-csv-files": () => import("@tool/merge-csv-files/page"),
  "mermaid-previewer": () => import("@tool/mermaid-previewer/page"),
  "mermaid-to-image-converter": () =>
    import("@tool/mermaid-to-image-converter/page"),
  "mermaid-to-pdf-converter": () =>
    import("@tool/mermaid-to-pdf-converter/page"),
  "mesh-inspector": () => import("@tool/mesh-inspector/page"),
  "mesh-simplifier": () => import("@tool/mesh-simplifier/page"),
  metronome: () => import("@tool/metronome/page"),
  "mhtml-to-html-converter": () => import("@tool/mhtml-to-html-converter/page"),
  "mhtml-to-pdf-converter": () => import("@tool/mhtml-to-pdf-converter/page"),
  "mhtml-viewer": () => import("@tool/mhtml-viewer/page"),
  "microphone-test": () => import("@tool/microphone-test/page"),
  "microsoft-word-to-pdf-converter": () =>
    import("@tool/microsoft-word-to-pdf-converter/page"),
  "microsoft-word-viewer": () => import("@tool/microsoft-word-viewer/page"),
  "midi-merger-splitter": () => import("@tool/midi-merger-splitter/page"),
  "midi-monitor": () => import("@tool/midi-monitor/page"),
  "midi-player": () => import("@tool/midi-player/page"),
  "midi-to-musicxml-converter": () =>
    import("@tool/midi-to-musicxml-converter/page"),
  "midi-to-sheet-music": () => import("@tool/midi-to-sheet-music/page"),
  "midi-to-wav-converter": () => import("@tool/midi-to-wav-converter/page"),
  "midi-transposer": () => import("@tool/midi-transposer/page"),
  "mime-type-lookup": () => import("@tool/mime-type-lookup/page"),
  "mkv-to-mp4-converter": () => import("@tool/mkv-to-mp4-converter/page"),
  "mkv-track-extractor": () => import("@tool/mkv-track-extractor/page"),
  "mobi-reader": () => import("@tool/mobi-reader/page"),
  "mobi-to-epub-converter": () => import("@tool/mobi-to-epub-converter/page"),
  "mobi-to-pdf-converter": () => import("@tool/mobi-to-pdf-converter/page"),
  "modbus-rtu-decoder": () => import("@tool/modbus-rtu-decoder/page"),
  "molar-mass-calculator": () => import("@tool/molar-mass-calculator/page"),
  "molecular-structure-viewer": () =>
    import("@tool/molecular-structure-viewer/page"),
  "monitor-gradient-test": () => import("@tool/monitor-gradient-test/page"),
  "morse-code-converter": () => import("@tool/morse-code-converter/page"),
  "mouse-tester": () => import("@tool/mouse-tester/page"),
  "mov-to-mp4-converter": () => import("@tool/mov-to-mp4-converter/page"),
  "mp3-tag-editor": () => import("@tool/mp3-tag-editor/page"),
  "mp4-subtitle-extractor": () => import("@tool/mp4-subtitle-extractor/page"),
  "mp4-to-mp3-converter": () => import("@tool/mp4-to-mp3-converter/page"),
  "msg-emlx-to-eml-converter": () =>
    import("@tool/msg-emlx-to-eml-converter/page"),
  "multitouch-test": () => import("@tool/multitouch-test/page"),
  "murmurhash3-x64-128-hash-text-or-file": () =>
    import("@tool/murmurhash3-x64-128-hash-text-or-file/page"),
  "murmurhash3-x86-128-hash-text-or-file": () =>
    import("@tool/murmurhash3-x86-128-hash-text-or-file/page"),
  "murmurhash3-x86-32-hash-text-or-file": () =>
    import("@tool/murmurhash3-x86-32-hash-text-or-file/page"),
  "musescore-viewer": () => import("@tool/musescore-viewer/page"),
  "musicxml-to-image-converter": () =>
    import("@tool/musicxml-to-image-converter/page"),
  "musicxml-to-midi-converter": () =>
    import("@tool/musicxml-to-midi-converter/page"),
  "musicxml-to-pdf-converter": () =>
    import("@tool/musicxml-to-pdf-converter/page"),
  "musicxml-transposer": () => import("@tool/musicxml-transposer/page"),
  "musicxml-viewer": () => import("@tool/musicxml-viewer/page"),
  "my-ip-address": () => import("@tool/my-ip-address/page"),
  "nanoid-generator": () => import("@tool/nanoid-generator/page"),
  "netcdf-classic-viewer": () => import("@tool/netcdf-classic-viewer/page"),
  "nfo-viewer": () => import("@tool/nfo-viewer/page"),
  "nft-metadata-batch-checker": () =>
    import("@tool/nft-metadata-batch-checker/page"),
  "nft-metadata-viewer": () => import("@tool/nft-metadata-viewer/page"),
  "nifti-viewer": () => import("@tool/nifti-viewer/page"),
  "nmea-to-gpx-converter": () => import("@tool/nmea-to-gpx-converter/page"),
  "notebook-export": () => import("@tool/notebook-export/page"),
  "notebook-viewer": () => import("@tool/notebook-viewer/page"),
  "number-base-converter": () => import("@tool/number-base-converter/page"),
  "numbers-to-xlsx-converter": () =>
    import("@tool/numbers-to-xlsx-converter/page"),
  "numpy-viewer": () => import("@tool/numpy-viewer/page"),
  "obj-to-stl-converter": () => import("@tool/obj-to-stl-converter/page"),
  "obj-viewer": () => import("@tool/obj-viewer/page"),
  "odp-viewer": () => import("@tool/odp-viewer/page"),
  "ods-to-xlsx-converter": () => import("@tool/ods-to-xlsx-converter/page"),
  "odt-docx-converter": () => import("@tool/odt-docx-converter/page"),
  "odt-to-pdf-converter": () => import("@tool/odt-to-pdf-converter/page"),
  "odt-viewer": () => import("@tool/odt-viewer/page"),
  "ofd-invoice-extractor": () => import("@tool/ofd-invoice-extractor/page"),
  "ofd-to-pdf-converter": () => import("@tool/ofd-to-pdf-converter/page"),
  "ofd-viewer": () => import("@tool/ofd-viewer/page"),
  "office-media-extractor": () => import("@tool/office-media-extractor/page"),
  "ofx-to-excel": () => import("@tool/ofx-to-excel/page"),
  "online-clock": () => import("@tool/online-clock/page"),
  "online-notepad": () => import("@tool/online-notepad/page"),
  "online-piano": () => import("@tool/online-piano/page"),
  "online-ruler": () => import("@tool/online-ruler/page"),
  "online-teleprompter": () => import("@tool/online-teleprompter/page"),
  "op-amp-gain-calculator": () => import("@tool/op-amp-gain-calculator/page"),
  "openapi-diff": () => import("@tool/openapi-diff/page"),
  "openapi-to-typescript-converter": () =>
    import("@tool/openapi-to-typescript-converter/page"),
  "openapi-viewer": () => import("@tool/openapi-viewer/page"),
  "openpgp-signature-verifier": () =>
    import("@tool/openpgp-signature-verifier/page"),
  "opml-editor": () => import("@tool/opml-editor/page"),
  "orbital-diagram-practice": () =>
    import("@tool/orbital-diagram-practice/page"),
  "osm-pbf-preview": () => import("@tool/osm-pbf-preview/page"),
  "parquet-viewer": () => import("@tool/parquet-viewer/page"),
  "password-strength-checker": () =>
    import("@tool/password-strength-checker/page"),
  "pbkdf2-key-derivation": () => import("@tool/pbkdf2-key-derivation/page"),
  "pcap-viewer": () => import("@tool/pcap-viewer/page"),
  "pcb-bom-cpl-checker": () => import("@tool/pcb-bom-cpl-checker/page"),
  "pdf-bates-numbering": () => import("@tool/pdf-bates-numbering/page"),
  "pdf-bleed-checker": () => import("@tool/pdf-bleed-checker/page"),
  "pdf-booklet-pages-per-sheet": () =>
    import("@tool/pdf-booklet-pages-per-sheet/page"),
  "pdf-bookmark-editor": () => import("@tool/pdf-bookmark-editor/page"),
  "pdf-compatible-ai-viewer": () =>
    import("@tool/pdf-compatible-ai-viewer/page"),
  "pdf-compressor": () => import("@tool/pdf-compressor/page"),
  "pdf-form-filler": () => import("@tool/pdf-form-filler/page"),
  "pdf-form-to-excel": () => import("@tool/pdf-form-to-excel/page"),
  "pdf-image-extractor": () => import("@tool/pdf-image-extractor/page"),
  "pdf-info-viewer": () => import("@tool/pdf-info-viewer/page"),
  "pdf-merger": () => import("@tool/pdf-merger/page"),
  "pdf-metadata-remover": () => import("@tool/pdf-metadata-remover/page"),
  "pdf-ocr": () => import("@tool/pdf-ocr/page"),
  "pdf-page-number-adder": () => import("@tool/pdf-page-number-adder/page"),
  "pdf-page-organizer": () => import("@tool/pdf-page-organizer/page"),
  "pdf-redactor": () => import("@tool/pdf-redactor/page"),
  "pdf-splitter": () => import("@tool/pdf-splitter/page"),
  "pdf-text-extractor": () => import("@tool/pdf-text-extractor/page"),
  "pdf-tiler": () => import("@tool/pdf-tiler/page"),
  "pdf-to-cbz-converter": () => import("@tool/pdf-to-cbz-converter/page"),
  "pdf-to-epub-converter": () => import("@tool/pdf-to-epub-converter/page"),
  "pdf-to-grayscale": () => import("@tool/pdf-to-grayscale/page"),
  "pdf-to-image-converter": () => import("@tool/pdf-to-image-converter/page"),
  "pdf-to-markdown-converter": () =>
    import("@tool/pdf-to-markdown-converter/page"),
  "pdf-to-pdfa-converter": () => import("@tool/pdf-to-pdfa-converter/page"),
  "pdf-viewer": () => import("@tool/pdf-viewer/page"),
  "pdf-watermark": () => import("@tool/pdf-watermark/page"),
  "percentage-calculator": () => import("@tool/percentage-calculator/page"),
  "percentage-change-calculator": () =>
    import("@tool/percentage-change-calculator/page"),
  "periodic-table": () => import("@tool/periodic-table/page"),
  "pgp-key-generator": () => import("@tool/pgp-key-generator/page"),
  "photo-contact-sheet-generator": () =>
    import("@tool/photo-contact-sheet-generator/page"),
  "photo-gps-map": () => import("@tool/photo-gps-map/page"),
  "pixel-art-editor": () => import("@tool/pixel-art-editor/page"),
  "placeholder-image-generator": () =>
    import("@tool/placeholder-image-generator/page"),
  "playback-speed-calculator": () =>
    import("@tool/playback-speed-calculator/page"),
  "plot-digitizer": () => import("@tool/plot-digitizer/page"),
  "ply-to-stl-obj-converter": () =>
    import("@tool/ply-to-stl-obj-converter/page"),
  "ply-viewer": () => import("@tool/ply-viewer/page"),
  "pmtiles-viewer": () => import("@tool/pmtiles-viewer/page"),
  "png-optimizer": () => import("@tool/png-optimizer/page"),
  "png-to-icns-converter": () => import("@tool/png-to-icns-converter/page"),
  "podcast-chapter-generator": () =>
    import("@tool/podcast-chapter-generator/page"),
  "polygon-area-perimeter-calculator": () =>
    import("@tool/polygon-area-perimeter-calculator/page"),
  "pomodoro-timer": () => import("@tool/pomodoro-timer/page"),
  "port-number-lookup": () => import("@tool/port-number-lookup/page"),
  "ppt-to-pdf-converter": () => import("@tool/ppt-to-pdf-converter/page"),
  "ppt-to-pptx-converter": () => import("@tool/ppt-to-pptx-converter/page"),
  "ppt-viewer": () => import("@tool/ppt-viewer/page"),
  "pptx-compressor": () => import("@tool/pptx-compressor/page"),
  "pptx-to-image-converter": () => import("@tool/pptx-to-image-converter/page"),
  "pptx-to-markdown-converter": () =>
    import("@tool/pptx-to-markdown-converter/page"),
  "pptx-to-pdf-converter": () => import("@tool/pptx-to-pdf-converter/page"),
  "pptx-to-word-handouts": () => import("@tool/pptx-to-word-handouts/page"),
  "pptx-viewer": () => import("@tool/pptx-viewer/page"),
  "prc-id-validator": () => import("@tool/prc-id-validator/page"),
  "prettier-code-formatter": () => import("@tool/prettier-code-formatter/page"),
  "prime-factorization-calculator": () =>
    import("@tool/prime-factorization-calculator/page"),
  "printer-test-page-generator": () =>
    import("@tool/printer-test-page-generator/page"),
  "probability-distribution-calculator": () =>
    import("@tool/probability-distribution-calculator/page"),
  "protect-pdf": () => import("@tool/protect-pdf/page"),
  "psd-viewer": () => import("@tool/psd-viewer/page"),
  "pst-to-mbox-converter": () => import("@tool/pst-to-mbox-converter/page"),
  "pst-viewer": () => import("@tool/pst-viewer/page"),
  "px-rem-em-converter": () => import("@tool/px-rem-em-converter/page"),
  "qr-code-generator": () => import("@tool/qr-code-generator/page"),
  "qr-code-reader": () => import("@tool/qr-code-reader/page"),
  "quadratic-equation-solver": () =>
    import("@tool/quadratic-equation-solver/page"),
  "quilt-layout-designer": () => import("@tool/quilt-layout-designer/page"),
  "radio-timecode": () => import("@tool/radio-timecode/page"),
  "random-coordinate-generator": () =>
    import("@tool/random-coordinate-generator/page"),
  "random-date-generator": () => import("@tool/random-date-generator/page"),
  "random-isbn-generator": () => import("@tool/random-isbn-generator/page"),
  "random-name-generator": () => import("@tool/random-name-generator/page"),
  "random-name-picker": () => import("@tool/random-name-picker/page"),
  "random-number-generator": () => import("@tool/random-number-generator/page"),
  "random-password-generator": () =>
    import("@tool/random-password-generator/page"),
  "random-phone-number-generator": () =>
    import("@tool/random-phone-number-generator/page"),
  "random-postal-code-generator": () =>
    import("@tool/random-postal-code-generator/page"),
  "random-team-generator": () => import("@tool/random-team-generator/page"),
  "random-upc-generator": () => import("@tool/random-upc-generator/page"),
  "random-vin-generator": () => import("@tool/random-vin-generator/page"),
  "rar-to-zip-converter": () => import("@tool/rar-to-zip-converter/page"),
  "ray-optics-simulator": () => import("@tool/ray-optics-simulator/page"),
  "rc-rlc-bode-plot": () => import("@tool/rc-rlc-bode-plot/page"),
  "reaction-time-test": () => import("@tool/reaction-time-test/page"),
  "refresh-rate-test": () => import("@tool/refresh-rate-test/page"),
  "regex-tester-replacer": () => import("@tool/regex-tester-replacer/page"),
  "remove-line-breaks": () => import("@tool/remove-line-breaks/page"),
  "remove-pdf-owner-password": () =>
    import("@tool/remove-pdf-owner-password/page"),
  "resize-pdf-pages": () => import("@tool/resize-pdf-pages/page"),
  "reverberation-time-calculator": () =>
    import("@tool/reverberation-time-calculator/page"),
  "reverse-ip-lookup": () => import("@tool/reverse-ip-lookup/page"),
  "rhythm-dictation": () => import("@tool/rhythm-dictation/page"),
  "rich-text-cleaner": () => import("@tool/rich-text-cleaner/page"),
  "right-triangle-calculator": () =>
    import("@tool/right-triangle-calculator/page"),
  "ripemd128-hash-text-or-file": () =>
    import("@tool/ripemd128-hash-text-or-file/page"),
  "ripemd160-hash-text-or-file": () =>
    import("@tool/ripemd160-hash-text-or-file/page"),
  "ripemd256-hash-text-or-file": () =>
    import("@tool/ripemd256-hash-text-or-file/page"),
  "ripemd320-hash-text-or-file": () =>
    import("@tool/ripemd320-hash-text-or-file/page"),
  "robots-txt-generator": () => import("@tool/robots-txt-generator/page"),
  "roman-numeral-converter": () => import("@tool/roman-numeral-converter/page"),
  "room-layout-planner": () => import("@tool/room-layout-planner/page"),
  "room-mode-calculator": () => import("@tool/room-mode-calculator/page"),
  "rot-cipher": () => import("@tool/rot-cipher/page"),
  "rotating-shift-schedule-generator": () =>
    import("@tool/rotating-shift-schedule-generator/page"),
  "rrule-tester": () => import("@tool/rrule-tester/page"),
  "rtf-to-docx-converter": () => import("@tool/rtf-to-docx-converter/page"),
  "rtf-to-pdf-converter": () => import("@tool/rtf-to-pdf-converter/page"),
  "rtf-viewer": () => import("@tool/rtf-viewer/page"),
  "rubiks-cube-algorithm-animator": () =>
    import("@tool/rubiks-cube-algorithm-animator/page"),
  "running-pace-calculator": () => import("@tool/running-pace-calculator/page"),
  "s3-file-manager": () => import("@tool/s3-file-manager/page"),
  "safetensors-viewer": () => import("@tool/safetensors-viewer/page"),
  "sales-tax-calculator": () => import("@tool/sales-tax-calculator/page"),
  "saml-response-viewer": () => import("@tool/saml-response-viewer/page"),
  "savings-goal-calculator": () => import("@tool/savings-goal-calculator/page"),
  "sbom-diff": () => import("@tool/sbom-diff/page"),
  "sbom-license-report": () => import("@tool/sbom-license-report/page"),
  "scientific-figure-panel-maker": () =>
    import("@tool/scientific-figure-panel-maker/page"),
  "scientific-notation-converter": () =>
    import("@tool/scientific-notation-converter/page"),
  "screen-recorder": () => import("@tool/screen-recorder/page"),
  "screen-size-ppi-calculator": () =>
    import("@tool/screen-size-ppi-calculator/page"),
  "screenshot-redactor": () => import("@tool/screenshot-redactor/page"),
  "screenshot-stitcher": () => import("@tool/screenshot-stitcher/page"),
  "scrypt-key-derivation": () => import("@tool/scrypt-key-derivation/page"),
  "serial-terminal": () => import("@tool/serial-terminal/page"),
  "sha1-hash-text-or-file": () => import("@tool/sha1-hash-text-or-file/page"),
  "sha224-hash-text-or-file": () =>
    import("@tool/sha224-hash-text-or-file/page"),
  "sha256-hash-text-or-file": () =>
    import("@tool/sha256-hash-text-or-file/page"),
  "sha3-224-hash-text-or-file": () =>
    import("@tool/sha3-224-hash-text-or-file/page"),
  "sha3-256-hash-text-or-file": () =>
    import("@tool/sha3-256-hash-text-or-file/page"),
  "sha3-384-hash-text-or-file": () =>
    import("@tool/sha3-384-hash-text-or-file/page"),
  "sha3-512-hash-text-or-file": () =>
    import("@tool/sha3-512-hash-text-or-file/page"),
  "sha384-hash-text-or-file": () =>
    import("@tool/sha384-hash-text-or-file/page"),
  "sha512-224-hash-text-or-file": () =>
    import("@tool/sha512-224-hash-text-or-file/page"),
  "sha512-256-hash-text-or-file": () =>
    import("@tool/sha512-256-hash-text-or-file/page"),
  "sha512-hash-text-or-file": () =>
    import("@tool/sha512-hash-text-or-file/page"),
  "shake128-hash-text-or-file": () =>
    import("@tool/shake128-hash-text-or-file/page"),
  "shake256-hash-text-or-file": () =>
    import("@tool/shake256-hash-text-or-file/page"),
  "shapefile-geojson-converter": () =>
    import("@tool/shapefile-geojson-converter/page"),
  "shapefile-reprojector": () => import("@tool/shapefile-reprojector/page"),
  "shapefile-viewer": () => import("@tool/shapefile-viewer/page"),
  "sheet-music-editor": () => import("@tool/sheet-music-editor/page"),
  "shopify-product-csv-validator": () =>
    import("@tool/shopify-product-csv-validator/page"),
  "shot-list-editor": () => import("@tool/shot-list-editor/page"),
  "sign-pdf": () => import("@tool/sign-pdf/page"),
  "significant-figures-calculator": () =>
    import("@tool/significant-figures-calculator/page"),
  "similar-photo-finder": () => import("@tool/similar-photo-finder/page"),
  "simple-interest-calculator": () =>
    import("@tool/simple-interest-calculator/page"),
  "siphash-128-2-4-hash-text-or-file": () =>
    import("@tool/siphash-128-2-4-hash-text-or-file/page"),
  "siphash-2-4-hash-text-or-file": () =>
    import("@tool/siphash-2-4-hash-text-or-file/page"),
  "sitemap-compare": () => import("@tool/sitemap-compare/page"),
  "sitemap-xml-generator": () => import("@tool/sitemap-xml-generator/page"),
  "slug-generator": () => import("@tool/slug-generator/page"),
  "sm3-hash-text-or-file": () => import("@tool/sm3-hash-text-or-file/page"),
  "solution-concentration-calculator": () =>
    import("@tool/solution-concentration-calculator/page"),
  "spf-record-validator": () => import("@tool/spf-record-validator/page"),
  "spreadsheet-data-export": () => import("@tool/spreadsheet-data-export/page"),
  "sprite-sheet-tool": () => import("@tool/sprite-sheet-tool/page"),
  "sql-formatter-and-linter": () =>
    import("@tool/sql-formatter-and-linter/page"),
  "sqlite-to-sql": () => import("@tool/sqlite-to-sql/page"),
  "sqlite-viewer": () => import("@tool/sqlite-viewer/page"),
  "sri-hash-generator": () => import("@tool/sri-hash-generator/page"),
  "ssh-key-generator": () => import("@tool/ssh-key-generator/page"),
  "ssh-public-key-fingerprint": () =>
    import("@tool/ssh-public-key-fingerprint/page"),
  "standard-deviation-percentile-calculator": () =>
    import("@tool/standard-deviation-percentile-calculator/page"),
  "step-to-glb-converter": () => import("@tool/step-to-glb-converter/page"),
  "step-to-obj-converter": () => import("@tool/step-to-obj-converter/page"),
  "step-to-stl-converter": () => import("@tool/step-to-stl-converter/page"),
  "step-viewer": () => import("@tool/step-viewer/page"),
  "stereo-channel-splitter": () => import("@tool/stereo-channel-splitter/page"),
  "stereo-to-mono": () => import("@tool/stereo-to-mono/page"),
  "stl-cut-and-scale": () => import("@tool/stl-cut-and-scale/page"),
  "stl-mesh-repair": () => import("@tool/stl-mesh-repair/page"),
  "stl-obj-to-glb-converter": () =>
    import("@tool/stl-obj-to-glb-converter/page"),
  "stl-to-3mf-converter": () => import("@tool/stl-to-3mf-converter/page"),
  "stl-to-obj-converter": () => import("@tool/stl-to-obj-converter/page"),
  "stl-viewer": () => import("@tool/stl-viewer/page"),
  stopwatch: () => import("@tool/stopwatch/page"),
  "storyboard-editor": () => import("@tool/storyboard-editor/page"),
  "stripe-payout-reconciliation": () =>
    import("@tool/stripe-payout-reconciliation/page"),
  "subtitle-checker": () => import("@tool/subtitle-checker/page"),
  "subtitle-converter": () => import("@tool/subtitle-converter/page"),
  "subtitle-drift-fixer": () => import("@tool/subtitle-drift-fixer/page"),
  "sup-to-srt-converter": () => import("@tool/sup-to-srt-converter/page"),
  "survey-sample-size-calculator": () =>
    import("@tool/survey-sample-size-calculator/page"),
  "svg-optimizer": () => import("@tool/svg-optimizer/page"),
  "svg-sprite-generator": () => import("@tool/svg-sprite-generator/page"),
  "svg-to-dxf-converter": () => import("@tool/svg-to-dxf-converter/page"),
  "svg-to-image-converter": () => import("@tool/svg-to-image-converter/page"),
  "svg-to-pdf-converter": () => import("@tool/svg-to-pdf-converter/page"),
  "svg-to-react-converter": () => import("@tool/svg-to-react-converter/page"),
  "svg-viewer": () => import("@tool/svg-viewer/page"),
  "syntax-tree-generator": () => import("@tool/syntax-tree-generator/page"),
  "tally-counter": () => import("@tool/tally-counter/page"),
  "tcx-viewer": () => import("@tool/tcx-viewer/page"),
  "test-email-address-generator": () =>
    import("@tool/test-email-address-generator/page"),
  "text-diff": () => import("@tool/text-diff/page"),
  "text-encoding-converter": () => import("@tool/text-encoding-converter/page"),
  "text-line-sorter": () => import("@tool/text-line-sorter/page"),
  "text-log-viewer": () => import("@tool/text-log-viewer/page"),
  "text-redactor": () => import("@tool/text-redactor/page"),
  "text-statistics": () => import("@tool/text-statistics/page"),
  "text-to-binary-converter": () =>
    import("@tool/text-to-binary-converter/page"),
  "textgrid-editor": () => import("@tool/textgrid-editor/page"),
  "tiff-merger-splitter": () => import("@tool/tiff-merger-splitter/page"),
  "tile-layout-planner": () => import("@tool/tile-layout-planner/page"),
  "time-adder": () => import("@tool/time-adder/page"),
  "time-diff-calculator": () => import("@tool/time-diff-calculator/page"),
  "time-zone-converter": () => import("@tool/time-zone-converter/page"),
  "timecode-calculator": () => import("@tool/timecode-calculator/page"),
  timer: () => import("@tool/timer/page"),
  "timing-diagram-editor": () => import("@tool/timing-diagram-editor/page"),
  "tip-calculator": () => import("@tool/tip-calculator/page"),
  tldr: () => import("@tool/tldr/page"),
  "toml-to-json-converter": () => import("@tool/toml-to-json-converter/page"),
  "toml-to-yaml-converter": () => import("@tool/toml-to-yaml-converter/page"),
  "topojson-geojson-converter": () =>
    import("@tool/topojson-geojson-converter/page"),
  "torrent-downloader": () => import("@tool/torrent-downloader/page"),
  "torrent-file-viewer": () => import("@tool/torrent-file-viewer/page"),
  "touchstone-viewer": () => import("@tool/touchstone-viewer/page"),
  "tournament-bracket-scheduler": () =>
    import("@tool/tournament-bracket-scheduler/page"),
  "transparent-image-trimmer": () =>
    import("@tool/transparent-image-trimmer/page"),
  "tuck-end-box-dieline-generator": () =>
    import("@tool/tuck-end-box-dieline-generator/page"),
  "typing-speed-test": () => import("@tool/typing-speed-test/page"),
  "typst-to-pdf-converter": () => import("@tool/typst-to-pdf-converter/page"),
  "typst-viewer": () => import("@tool/typst-viewer/page"),
  "ulid-generator": () => import("@tool/ulid-generator/page"),
  "unicode-escape-unescape": () => import("@tool/unicode-escape-unescape/page"),
  "unicode-invisible-character-checker": () =>
    import("@tool/unicode-invisible-character-checker/page"),
  "unicode-normalizer": () => import("@tool/unicode-normalizer/page"),
  "unicode-punycode-converter": () =>
    import("@tool/unicode-punycode-converter/page"),
  "unit-converter": () => import("@tool/unit-converter/page"),
  "unit-price-calculator": () => import("@tool/unit-price-calculator/page"),
  "unix-timestamp-converter": () =>
    import("@tool/unix-timestamp-converter/page"),
  "url-component-encoder-decoder": () =>
    import("@tool/url-component-encoder-decoder/page"),
  "url-extractor": () => import("@tool/url-extractor/page"),
  "url-parser-builder": () => import("@tool/url-parser-builder/page"),
  "url-tracking-cleaner": () => import("@tool/url-tracking-cleaner/page"),
  "usb-device-inspector": () => import("@tool/usb-device-inspector/page"),
  "usdz-viewer": () => import("@tool/usdz-viewer/page"),
  "user-agent-parser": () => import("@tool/user-agent-parser/page"),
  "utm-link-builder": () => import("@tool/utm-link-builder/page"),
  "uuid-base64-hex-decimal-octal-binary-converter": () =>
    import("@tool/uuid-base64-hex-decimal-octal-binary-converter/page"),
  "uuid-decoder": () => import("@tool/uuid-decoder/page"),
  "uuid-max-generator": () => import("@tool/uuid-max-generator/page"),
  "uuid-nil-generator": () => import("@tool/uuid-nil-generator/page"),
  "uuid-v1-generator": () => import("@tool/uuid-v1-generator/page"),
  "uuid-v1-v6-converter": () => import("@tool/uuid-v1-v6-converter/page"),
  "uuid-v3-generator": () => import("@tool/uuid-v3-generator/page"),
  "uuid-v4-bulk-generator": () => import("@tool/uuid-v4-bulk-generator/page"),
  "uuid-v4-generator": () => import("@tool/uuid-v4-generator/page"),
  "uuid-v5-generator": () => import("@tool/uuid-v5-generator/page"),
  "uuid-v6-generator": () => import("@tool/uuid-v6-generator/page"),
  "uuid-v7-generator": () => import("@tool/uuid-v7-generator/page"),
  "uuid-validator": () => import("@tool/uuid-validator/page"),
  "validate-pdfa": () => import("@tool/validate-pdfa/page"),
  "vcard-csv-converter": () => import("@tool/vcard-csv-converter/page"),
  "vcard-generator": () => import("@tool/vcard-generator/page"),
  "vcf-merger": () => import("@tool/vcf-merger/page"),
  "verify-pdf-signatures": () => import("@tool/verify-pdf-signatures/page"),
  "video-audio-editor": () => import("@tool/video-audio-editor/page"),
  "video-audio-extractor": () => import("@tool/video-audio-extractor/page"),
  "video-compressor": () => import("@tool/video-compressor/page"),
  "video-contact-sheet": () => import("@tool/video-contact-sheet/page"),
  "video-cropper": () => import("@tool/video-cropper/page"),
  "video-frame-extractor": () => import("@tool/video-frame-extractor/page"),
  "video-merger": () => import("@tool/video-merger/page"),
  "video-metadata-cleaner": () => import("@tool/video-metadata-cleaner/page"),
  "video-pixelation": () => import("@tool/video-pixelation/page"),
  "video-speed-changer": () => import("@tool/video-speed-changer/page"),
  "video-subtitle-generator": () =>
    import("@tool/video-subtitle-generator/page"),
  "video-to-gif": () => import("@tool/video-to-gif/page"),
  "video-trimmer": () => import("@tool/video-trimmer/page"),
  "video-watermark": () => import("@tool/video-watermark/page"),
  "video-waveform-vectorscope": () =>
    import("@tool/video-waveform-vectorscope/page"),
  "vin-validator": () => import("@tool/vin-validator/page"),
  "vlsm-calculator": () => import("@tool/vlsm-calculator/page"),
  "volleyball-rotation-diagram": () =>
    import("@tool/volleyball-rotation-diagram/page"),
  "warc-viewer": () => import("@tool/warc-viewer/page"),
  "webarchive-to-html-converter": () =>
    import("@tool/webarchive-to-html-converter/page"),
  "webcam-test": () => import("@tool/webcam-test/page"),
  "wedding-seating-chart-maker": () =>
    import("@tool/wedding-seating-chart-maker/page"),
  "weighted-average-calculator": () =>
    import("@tool/weighted-average-calculator/page"),
  "wgs84-gcj02-converter": () => import("@tool/wgs84-gcj02-converter/page"),
  "whatsapp-chat-viewer": () => import("@tool/whatsapp-chat-viewer/page"),
  "whirlpool-hash-text-or-file": () =>
    import("@tool/whirlpool-hash-text-or-file/page"),
  "wkt-geojson-converter": () => import("@tool/wkt-geojson-converter/page"),
  "word-document-cleaner": () => import("@tool/word-document-cleaner/page"),
  "word-template-filler": () => import("@tool/word-template-filler/page"),
  "work-hours-calculator": () => import("@tool/work-hours-calculator/page"),
  "wps-to-pdf-converter": () => import("@tool/wps-to-pdf-converter/page"),
  "wps-viewer": () => import("@tool/wps-viewer/page"),
  "x509-certificate-chain-analyzer": () =>
    import("@tool/x509-certificate-chain-analyzer/page"),
  "xiangqi-board-editor": () => import("@tool/xiangqi-board-editor/page"),
  "xliff-po-translation-checker": () =>
    import("@tool/xliff-po-translation-checker/page"),
  "xls-to-xlsx-converter": () => import("@tool/xls-to-xlsx-converter/page"),
  "xlsx-to-ods-converter": () => import("@tool/xlsx-to-ods-converter/page"),
  "xlsx-viewer": () => import("@tool/xlsx-viewer/page"),
  "xml-schema-validator": () => import("@tool/xml-schema-validator/page"),
  "xml-to-json-converter": () => import("@tool/xml-to-json-converter/page"),
  "xpath-tester": () => import("@tool/xpath-tester/page"),
  "xrd-pattern-annotator": () => import("@tool/xrd-pattern-annotator/page"),
  "xrechnung-zugferd-to-csv": () =>
    import("@tool/xrechnung-zugferd-to-csv/page"),
  "xxhash-xxh3-128-hash-text-or-file": () =>
    import("@tool/xxhash-xxh3-128-hash-text-or-file/page"),
  "xxhash-xxh3-64-hash-text-or-file": () =>
    import("@tool/xxhash-xxh3-64-hash-text-or-file/page"),
  "xxhash-xxh32-hash-text-or-file": () =>
    import("@tool/xxhash-xxh32-hash-text-or-file/page"),
  "xxhash-xxh64-hash-text-or-file": () =>
    import("@tool/xxhash-xxh64-hash-text-or-file/page"),
  "yaml-to-json-converter": () => import("@tool/yaml-to-json-converter/page"),
  "yaml-to-toml-converter": () => import("@tool/yaml-to-toml-converter/page"),
  "zip-creator": () => import("@tool/zip-creator/page"),
  "zip-file-recovery": () => import("@tool/zip-file-recovery/page"),
  "zpl-viewer": () => import("@tool/zpl-viewer/page"),
}
