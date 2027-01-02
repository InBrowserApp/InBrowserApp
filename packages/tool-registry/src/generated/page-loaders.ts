import type { AstroComponentFactory } from "astro/runtime/server/index.js"

type ToolPageModule = { default: AstroComponentFactory }
type ToolPageLoader = () => Promise<ToolPageModule>

export const toolPageLoaders: Readonly<Record<string, ToolPageLoader>> = {
  "1d-collision-calculator": () => import("@tool/1d-collision-calculator/page"),
  "2-stroke-mix-calculator": () => import("@tool/2-stroke-mix-calculator/page"),
  "2fa-authenticator": () => import("@tool/2fa-authenticator/page"),
  "3d-model-comparison": () => import("@tool/3d-model-comparison/page"),
  "3d-model-turntable-video": () =>
    import("@tool/3d-model-turntable-video/page"),
  "3d-printing-cost-calculator": () =>
    import("@tool/3d-printing-cost-calculator/page"),
  "3d-printing-flow-rate-calculator": () =>
    import("@tool/3d-printing-flow-rate-calculator/page"),
  "3d-section-viewer": () => import("@tool/3d-section-viewer/page"),
  "3mf-part-merge-split": () => import("@tool/3mf-part-merge-split/page"),
  "3mf-to-stl-converter": () => import("@tool/3mf-to-stl-converter/page"),
  "3mf-viewer": () => import("@tool/3mf-viewer/page"),
  "4-20ma-calculator": () => import("@tool/4-20ma-calculator/page"),
  "401k-match-calculator": () => import("@tool/401k-match-calculator/page"),
  "52-week-money-challenge": () => import("@tool/52-week-money-challenge/page"),
  "555-timer-calculator": () => import("@tool/555-timer-calculator/page"),
  "7z-to-zip-converter": () => import("@tool/7z-to-zip-converter/page"),
  "ab-test-sample-size-calculator": () =>
    import("@tool/ab-test-sample-size-calculator/page"),
  "ab-test-significance-calculator": () =>
    import("@tool/ab-test-significance-calculator/page"),
  "aba-routing-number-validator": () =>
    import("@tool/aba-routing-number-validator/page"),
  "abc-inventory-analysis": () => import("@tool/abc-inventory-analysis/page"),
  "abc-notation-previewer": () => import("@tool/abc-notation-previewer/page"),
  "abc-notation-to-image-converter": () =>
    import("@tool/abc-notation-to-image-converter/page"),
  "abc-notation-to-midi-converter": () =>
    import("@tool/abc-notation-to-midi-converter/page"),
  "abc-notation-to-pdf-converter": () =>
    import("@tool/abc-notation-to-pdf-converter/page"),
  "absolute-humidity-calculator": () =>
    import("@tool/absolute-humidity-calculator/page"),
  "abv-calculator": () => import("@tool/abv-calculator/page"),
  "acceleration-calculator": () => import("@tool/acceleration-calculator/page"),
  "acid-base-titration-curve": () =>
    import("@tool/acid-base-titration-curve/page"),
  "add-border-to-image": () => import("@tool/add-border-to-image/page"),
  "add-grid-to-image": () => import("@tool/add-grid-to-image/page"),
  "add-line-numbers": () => import("@tool/add-line-numbers/page"),
  "add-outline-to-image": () => import("@tool/add-outline-to-image/page"),
  "add-prefix-suffix": () => import("@tool/add-prefix-suffix/page"),
  "add-vignette-to-photo": () => import("@tool/add-vignette-to-photo/page"),
  "adler32-hash-text-or-file": () =>
    import("@tool/adler32-hash-text-or-file/page"),
  "aes-decryptor": () => import("@tool/aes-decryptor/page"),
  "aes-encryptor": () => import("@tool/aes-encryptor/page"),
  "age-difference-calculator": () =>
    import("@tool/age-difference-calculator/page"),
  "age-file-encryption": () => import("@tool/age-file-encryption/page"),
  "ai-image-upscaler": () => import("@tool/ai-image-upscaler/page"),
  "air-changes-per-hour-calculator": () =>
    import("@tool/air-changes-per-hour-calculator/page"),
  "air-conditioner-btu-calculator": () =>
    import("@tool/air-conditioner-btu-calculator/page"),
  "air-core-inductor-calculator": () =>
    import("@tool/air-core-inductor-calculator/page"),
  "amazon-order-history-analyzer": () =>
    import("@tool/amazon-order-history-analyzer/page"),
  "android-app-bundle-viewer": () =>
    import("@tool/android-app-bundle-viewer/page"),
  "android-call-log-viewer": () => import("@tool/android-call-log-viewer/page"),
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
  "anki-to-csv-converter": () => import("@tool/anki-to-csv-converter/page"),
  "annotate-pdf": () => import("@tool/annotate-pdf/page"),
  "annuity-calculator": () => import("@tool/annuity-calculator/page"),
  "answer-sheet-generator": () => import("@tool/answer-sheet-generator/page"),
  "apk-manifest-viewer": () => import("@tool/apk-manifest-viewer/page"),
  "apk-permission-comparison": () =>
    import("@tool/apk-permission-comparison/page"),
  "apng-compressor": () => import("@tool/apng-compressor/page"),
  "apng-maker": () => import("@tool/apng-maker/page"),
  "apng-to-animated-webp-converter": () =>
    import("@tool/apng-to-animated-webp-converter/page"),
  "apng-to-gif-converter": () => import("@tool/apng-to-gif-converter/page"),
  "app-icon-generator": () => import("@tool/app-icon-generator/page"),
  "apple-health-to-csv-converter": () =>
    import("@tool/apple-health-to-csv-converter/page"),
  "apy-calculator": () => import("@tool/apy-calculator/page"),
  "aquarium-water-change-calculator": () =>
    import("@tool/aquarium-water-change-calculator/page"),
  "arc-radius-calculator": () => import("@tool/arc-radius-calculator/page"),
  "archive-viewer": () => import("@tool/archive-viewer/page"),
  "area-calculator": () => import("@tool/area-calculator/page"),
  "area-moment-of-inertia-calculator": () =>
    import("@tool/area-moment-of-inertia-calculator/page"),
  "argon2-hash-password": () => import("@tool/argon2-hash-password/page"),
  "argon2-hash-password-verifier": () =>
    import("@tool/argon2-hash-password-verifier/page"),
  "arrow-ipc-viewer": () => import("@tool/arrow-ipc-viewer/page"),
  "ascii-art-generator": () => import("@tool/ascii-art-generator/page"),
  "ascii-table": () => import("@tool/ascii-table/page"),
  "asciidoc-to-html-converter": () =>
    import("@tool/asciidoc-to-html-converter/page"),
  "asciidoc-to-pdf-converter": () =>
    import("@tool/asciidoc-to-pdf-converter/page"),
  "asciidoc-viewer": () => import("@tool/asciidoc-viewer/page"),
  "aspect-ratio-calculator": () => import("@tool/aspect-ratio-calculator/page"),
  "asphalt-calculator": () => import("@tool/asphalt-calculator/page"),
  "ass-subtitle-preview": () => import("@tool/ass-subtitle-preview/page"),
  "astrophotography-exposure-calculator": () =>
    import("@tool/astrophotography-exposure-calculator/page"),
  "attendance-calculator": () => import("@tool/attendance-calculator/page"),
  "audacity-label-converter": () =>
    import("@tool/audacity-label-converter/page"),
  "audio-converter": () => import("@tool/audio-converter/page"),
  "audio-equalizer": () => import("@tool/audio-equalizer/page"),
  "audio-fade-in-out": () => import("@tool/audio-fade-in-out/page"),
  "audio-file-player": () => import("@tool/audio-file-player/page"),
  "audio-file-size-calculator": () =>
    import("@tool/audio-file-size-calculator/page"),
  "audio-level-converter": () => import("@tool/audio-level-converter/page"),
  "audio-loudness-normalizer": () =>
    import("@tool/audio-loudness-normalizer/page"),
  "audio-noise-reduction": () => import("@tool/audio-noise-reduction/page"),
  "audio-pitch-analyzer": () => import("@tool/audio-pitch-analyzer/page"),
  "audio-pitch-changer": () => import("@tool/audio-pitch-changer/page"),
  "audio-recorder": () => import("@tool/audio-recorder/page"),
  "audio-reverser": () => import("@tool/audio-reverser/page"),
  "audio-silence-remover": () => import("@tool/audio-silence-remover/page"),
  "audio-spectrogram": () => import("@tool/audio-spectrogram/page"),
  "audio-spectrum-analyzer": () => import("@tool/audio-spectrum-analyzer/page"),
  "audio-speed-changer": () => import("@tool/audio-speed-changer/page"),
  "audio-test-signal-generator": () =>
    import("@tool/audio-test-signal-generator/page"),
  "audio-to-text": () => import("@tool/audio-to-text/page"),
  "audio-trimmer-merger": () => import("@tool/audio-trimmer-merger/page"),
  "audio-video-sync-test": () => import("@tool/audio-video-sync-test/page"),
  "audio-volume-changer": () => import("@tool/audio-volume-changer/page"),
  "audio-waveform-generator": () =>
    import("@tool/audio-waveform-generator/page"),
  "auto-loan-calculator": () => import("@tool/auto-loan-calculator/page"),
  "award-certificate-maker": () => import("@tool/award-certificate-maker/page"),
  "awg-wire-size-converter": () => import("@tool/awg-wire-size-converter/page"),
  "azw3-to-pdf-converter": () => import("@tool/azw3-to-pdf-converter/page"),
  "backpacking-weight-calculator": () =>
    import("@tool/backpacking-weight-calculator/page"),
  "bakers-percentage-calculator": () =>
    import("@tool/bakers-percentage-calculator/page"),
  "balance-transfer-calculator": () =>
    import("@tool/balance-transfer-calculator/page"),
  "balloon-payment-calculator": () =>
    import("@tool/balloon-payment-calculator/page"),
  "baluster-spacing-calculator": () =>
    import("@tool/baluster-spacing-calculator/page"),
  "bar-chart-maker": () => import("@tool/bar-chart-maker/page"),
  "barbell-plate-calculator": () =>
    import("@tool/barbell-plate-calculator/page"),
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
  "baseball-batting-stats-calculator": () =>
    import("@tool/baseball-batting-stats-calculator/page"),
  "baseball-pitching-stats-calculator": () =>
    import("@tool/baseball-pitching-stats-calculator/page"),
  "basic-auth-decoder": () => import("@tool/basic-auth-decoder/page"),
  "basic-auth-generator": () => import("@tool/basic-auth-generator/page"),
  "basketball-shooting-percentage-calculator": () =>
    import("@tool/basketball-shooting-percentage-calculator/page"),
  "basketball-tactics-board": () =>
    import("@tool/basketball-tactics-board/page"),
  "batch-file-renamer": () => import("@tool/batch-file-renamer/page"),
  "batch-image-converter": () => import("@tool/batch-image-converter/page"),
  "battery-charge-time-calculator": () =>
    import("@tool/battery-charge-time-calculator/page"),
  "battery-pack-calculator": () => import("@tool/battery-pack-calculator/page"),
  "battery-runtime-calculator": () =>
    import("@tool/battery-runtime-calculator/page"),
  "bayes-theorem-calculator": () =>
    import("@tool/bayes-theorem-calculator/page"),
  "bcrypt-hash-password": () => import("@tool/bcrypt-hash-password/page"),
  "bcrypt-hash-password-verifier": () =>
    import("@tool/bcrypt-hash-password-verifier/page"),
  "beam-reaction-calculator": () =>
    import("@tool/beam-reaction-calculator/page"),
  "belt-length-calculator": () => import("@tool/belt-length-calculator/page"),
  "bend-allowance-calculator": () =>
    import("@tool/bend-allowance-calculator/page"),
  "bias-binding-calculator": () => import("@tool/bias-binding-calculator/page"),
  "bibliography-converter": () => import("@tool/bibliography-converter/page"),
  "bibtex-to-csv-converter": () => import("@tool/bibtex-to-csv-converter/page"),
  "bic-swift-validator": () => import("@tool/bic-swift-validator/page"),
  "bike-chain-length-calculator": () =>
    import("@tool/bike-chain-length-calculator/page"),
  "bike-gear-calculator": () => import("@tool/bike-gear-calculator/page"),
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
  "bingo-caller": () => import("@tool/bingo-caller/page"),
  "bingo-card-generator": () => import("@tool/bingo-card-generator/page"),
  "bip39-mnemonic-generator": () =>
    import("@tool/bip39-mnemonic-generator/page"),
  "blake2b-hash-text-or-file": () =>
    import("@tool/blake2b-hash-text-or-file/page"),
  "blake2s-hash-text-or-file": () =>
    import("@tool/blake2s-hash-text-or-file/page"),
  "blake3-hash-text-or-file": () =>
    import("@tool/blake3-hash-text-or-file/page"),
  "bland-altman-plot-maker": () => import("@tool/bland-altman-plot-maker/page"),
  "blank-guitar-diagrams": () => import("@tool/blank-guitar-diagrams/page"),
  "blood-sugar-converter": () => import("@tool/blood-sugar-converter/page"),
  "bluetooth-le-explorer": () => import("@tool/bluetooth-le-explorer/page"),
  "blur-image": () => import("@tool/blur-image/page"),
  "bmi-calculator": () => import("@tool/bmi-calculator/page"),
  "bmr-calculator": () => import("@tool/bmr-calculator/page"),
  "board-foot-calculator": () => import("@tool/board-foot-calculator/page"),
  "body-fat-calculator": () => import("@tool/body-fat-calculator/page"),
  "body-surface-area-calculator": () =>
    import("@tool/body-surface-area-calculator/page"),
  "bolt-circle-calculator": () => import("@tool/bolt-circle-calculator/page"),
  "bond-yield-calculator": () => import("@tool/bond-yield-calculator/page"),
  "book-spine-width-calculator": () =>
    import("@tool/book-spine-width-calculator/page"),
  "bookmarks-html-generator": () =>
    import("@tool/bookmarks-html-generator/page"),
  "bookmarks-to-csv-converter": () =>
    import("@tool/bookmarks-to-csv-converter/page"),
  "borehole-log-generator": () => import("@tool/borehole-log-generator/page"),
  "bowling-score-calculator": () =>
    import("@tool/bowling-score-calculator/page"),
  "box-plot-maker": () => import("@tool/box-plot-maker/page"),
  "bpm-detector": () => import("@tool/bpm-detector/page"),
  "bpm-to-ms-calculator": () => import("@tool/bpm-to-ms-calculator/page"),
  "bpmn-editor": () => import("@tool/bpmn-editor/page"),
  "bpmn-to-pdf-converter": () => import("@tool/bpmn-to-pdf-converter/page"),
  "bpmn-viewer": () => import("@tool/bpmn-viewer/page"),
  "break-even-calculator": () => import("@tool/break-even-calculator/page"),
  "brick-calculator": () => import("@tool/brick-calculator/page"),
  "bridge-hand-editor": () => import("@tool/bridge-hand-editor/page"),
  "brine-calculator": () => import("@tool/brine-calculator/page"),
  "browser-history-to-csv": () => import("@tool/browser-history-to-csv/page"),
  "browser-media-codec-test": () =>
    import("@tool/browser-media-codec-test/page"),
  "bubble-chart-maker": () => import("@tool/bubble-chart-maker/page"),
  "bulk-barcode-label-generator": () =>
    import("@tool/bulk-barcode-label-generator/page"),
  "bulk-barcode-scanner": () => import("@tool/bulk-barcode-scanner/page"),
  "bulk-qr-code-generator": () => import("@tool/bulk-qr-code-generator/page"),
  "buoyancy-calculator": () => import("@tool/buoyancy-calculator/page"),
  "burn-subtitles-into-video": () =>
    import("@tool/burn-subtitles-into-video/page"),
  "business-card-maker": () => import("@tool/business-card-maker/page"),
  "business-days-calculator": () =>
    import("@tool/business-days-calculator/page"),
  "business-hours-calculator": () =>
    import("@tool/business-hours-calculator/page"),
  "bvh-viewer": () => import("@tool/bvh-viewer/page"),
  "cabinet-door-size-calculator": () =>
    import("@tool/cabinet-door-size-calculator/page"),
  "cad-measurement": () => import("@tool/cad-measurement/page"),
  "caffeine-half-life-calculator": () =>
    import("@tool/caffeine-half-life-calculator/page"),
  "cagr-calculator": () => import("@tool/cagr-calculator/page"),
  "caj-to-pdf-converter": () => import("@tool/caj-to-pdf-converter/page"),
  "caj-viewer": () => import("@tool/caj-viewer/page"),
  "cake-pan-converter": () => import("@tool/cake-pan-converter/page"),
  "calories-burned-calculator": () =>
    import("@tool/calories-burned-calculator/page"),
  camera: () => import("@tool/camera/page"),
  "camt-to-csv-converter": () => import("@tool/camt-to-csv-converter/page"),
  "candle-wax-calculator": () => import("@tool/candle-wax-calculator/page"),
  "capacitor-code-calculator": () =>
    import("@tool/capacitor-code-calculator/page"),
  "capacitor-energy-calculator": () =>
    import("@tool/capacitor-energy-calculator/page"),
  "capm-calculator": () => import("@tool/capm-calculator/page"),
  "capo-chord-transposer": () => import("@tool/capo-chord-transposer/page"),
  "car-co2-emissions-calculator": () =>
    import("@tool/car-co2-emissions-calculator/page"),
  "car-lease-buyout-calculator": () =>
    import("@tool/car-lease-buyout-calculator/page"),
  "car-lease-calculator": () => import("@tool/car-lease-calculator/page"),
  "car-ownership-cost-calculator": () =>
    import("@tool/car-ownership-cost-calculator/page"),
  "case-converter": () => import("@tool/case-converter/page"),
  "cash-conversion-cycle-calculator": () =>
    import("@tool/cash-conversion-cycle-calculator/page"),
  "cash-counter": () => import("@tool/cash-counter/page"),
  "cash-on-cash-return-calculator": () =>
    import("@tool/cash-on-cash-return-calculator/page"),
  "cash-runway-calculator": () => import("@tool/cash-runway-calculator/page"),
  "cb7-reader": () => import("@tool/cb7-reader/page"),
  "cb7-to-pdf-converter": () => import("@tool/cb7-to-pdf-converter/page"),
  "cbm-calculator": () => import("@tool/cbm-calculator/page"),
  "cbor-messagepack-converter": () =>
    import("@tool/cbor-messagepack-converter/page"),
  "cbr-reader": () => import("@tool/cbr-reader/page"),
  "cbr-to-cbz-converter": () => import("@tool/cbr-to-cbz-converter/page"),
  "cbr-to-pdf-converter": () => import("@tool/cbr-to-pdf-converter/page"),
  "cbz-reader": () => import("@tool/cbz-reader/page"),
  "cbz-to-epub-converter": () => import("@tool/cbz-to-epub-converter/page"),
  "cbz-to-pdf-converter": () => import("@tool/cbz-to-pdf-converter/page"),
  "cctv-storage-calculator": () => import("@tool/cctv-storage-calculator/page"),
  "center-of-mass-calculator": () =>
    import("@tool/center-of-mass-calculator/page"),
  "centripetal-force-calculator": () =>
    import("@tool/centripetal-force-calculator/page"),
  "certificate-public-key-parser": () =>
    import("@tool/certificate-public-key-parser/page"),
  "chatgpt-to-markdown": () => import("@tool/chatgpt-to-markdown/page"),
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
  "chi-square-test-calculator": () =>
    import("@tool/chi-square-test-calculator/page"),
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
  "cholesterol-converter": () => import("@tool/cholesterol-converter/page"),
  "chord-progression-builder": () =>
    import("@tool/chord-progression-builder/page"),
  "chromatic-tuner": () => import("@tool/chromatic-tuner/page"),
  "chrome-bookmarks-to-html-converter": () =>
    import("@tool/chrome-bookmarks-to-html-converter/page"),
  "chrome-history-to-csv-converter": () =>
    import("@tool/chrome-history-to-csv-converter/page"),
  "chrome-netlog-viewer": () => import("@tool/chrome-netlog-viewer/page"),
  "cidr-parser": () => import("@tool/cidr-parser/page"),
  "cidrs-merger-excluder": () => import("@tool/cidrs-merger-excluder/page"),
  "circle-calculator": () => import("@tool/circle-calculator/page"),
  "circle-image-cropper": () => import("@tool/circle-image-cropper/page"),
  "circle-of-fifths": () => import("@tool/circle-of-fifths/page"),
  "circle-skirt-calculator": () => import("@tool/circle-skirt-calculator/page"),
  "cityhash64-hash-text-or-file": () =>
    import("@tool/cityhash64-hash-text-or-file/page"),
  "classroom-seating-chart-maker": () =>
    import("@tool/classroom-seating-chart-maker/page"),
  "claude-to-markdown": () => import("@tool/claude-to-markdown/page"),
  "clear-notebook-outputs": () => import("@tool/clear-notebook-outputs/page"),
  "click-speed-test": () => import("@tool/click-speed-test/page"),
  "clock-out-calculator": () => import("@tool/clock-out-calculator/page"),
  "coast-fire-calculator": () => import("@tool/coast-fire-calculator/page"),
  "code-minifier": () => import("@tool/code-minifier/page"),
  "code-screenshot-generator": () =>
    import("@tool/code-screenshot-generator/page"),
  "coffee-extraction-yield-calculator": () =>
    import("@tool/coffee-extraction-yield-calculator/page"),
  "coffee-to-water-ratio-calculator": () =>
    import("@tool/coffee-to-water-ratio-calculator/page"),
  "cohens-d-calculator": () => import("@tool/cohens-d-calculator/page"),
  "color-blindness-simulator": () =>
    import("@tool/color-blindness-simulator/page"),
  "color-contrast-checker": () => import("@tool/color-contrast-checker/page"),
  "color-contrast-matrix": () => import("@tool/color-contrast-matrix/page"),
  "color-converter": () => import("@tool/color-converter/page"),
  "color-mixer": () => import("@tool/color-mixer/page"),
  "color-palette-generator": () => import("@tool/color-palette-generator/page"),
  "color-picker": () => import("@tool/color-picker/page"),
  "combine-excel-sheets": () => import("@tool/combine-excel-sheets/page"),
  "comic-image-extractor": () => import("@tool/comic-image-extractor/page"),
  "comma-separated-list-converter": () =>
    import("@tool/comma-separated-list-converter/page"),
  "compare-excel-csv": () => import("@tool/compare-excel-csv/page"),
  "compare-excel-workbooks": () => import("@tool/compare-excel-workbooks/page"),
  "compare-pdf": () => import("@tool/compare-pdf/page"),
  "compare-word-documents": () => import("@tool/compare-word-documents/page"),
  "complex-number-calculator": () =>
    import("@tool/complex-number-calculator/page"),
  "compound-interest-calculator": () =>
    import("@tool/compound-interest-calculator/page"),
  "concrete-calculator": () => import("@tool/concrete-calculator/page"),
  "concrete-steps-calculator": () =>
    import("@tool/concrete-steps-calculator/page"),
  "cone-template-generator": () => import("@tool/cone-template-generator/page"),
  "confidence-interval-calculator": () =>
    import("@tool/confidence-interval-calculator/page"),
  "confusion-matrix-calculator": () =>
    import("@tool/confusion-matrix-calculator/page"),
  "cookie-parser": () => import("@tool/cookie-parser/page"),
  "cooking-time-planner": () => import("@tool/cooking-time-planner/page"),
  "cooper-test-calculator": () => import("@tool/cooper-test-calculator/page"),
  "coordinate-plane-generator": () =>
    import("@tool/coordinate-plane-generator/page"),
  "cornell-notes-template": () => import("@tool/cornell-notes-template/page"),
  "correlation-matrix-calculator": () =>
    import("@tool/correlation-matrix-calculator/page"),
  "countdown-to-date": () => import("@tool/countdown-to-date/page"),
  "cpc-cpa-calculator": () => import("@tool/cpc-cpa-calculator/page"),
  "cpm-calculator": () => import("@tool/cpm-calculator/page"),
  "crc-checksum-calculator": () => import("@tool/crc-checksum-calculator/page"),
  "create-fillable-pdf": () => import("@tool/create-fillable-pdf/page"),
  "credit-card-interest-calculator": () =>
    import("@tool/credit-card-interest-calculator/page"),
  "credit-card-minimum-payment-calculator": () =>
    import("@tool/credit-card-minimum-payment-calculator/page"),
  "credit-card-validator": () => import("@tool/credit-card-validator/page"),
  "credit-utilization-calculator": () =>
    import("@tool/credit-utilization-calculator/page"),
  "cricket-run-rate-calculator": () =>
    import("@tool/cricket-run-rate-calculator/page"),
  "critical-path-calculator": () =>
    import("@tool/critical-path-calculator/page"),
  "critical-swim-speed-calculator": () =>
    import("@tool/critical-swim-speed-calculator/page"),
  "cron-expression-generator": () =>
    import("@tool/cron-expression-generator/page"),
  "cron-expression-parser": () => import("@tool/cron-expression-parser/page"),
  "crop-pdf": () => import("@tool/crop-pdf/page"),
  "cross-stitch-fabric-calculator": () =>
    import("@tool/cross-stitch-fabric-calculator/page"),
  "cross-stitch-pattern-maker": () =>
    import("@tool/cross-stitch-pattern-maker/page"),
  "crosswind-calculator": () => import("@tool/crosswind-calculator/page"),
  "crossword-maker": () => import("@tool/crossword-maker/page"),
  "crown-molding-angle-calculator": () =>
    import("@tool/crown-molding-angle-calculator/page"),
  "crystal-unit-cell-viewer": () =>
    import("@tool/crystal-unit-cell-viewer/page"),
  "csr-generator": () => import("@tool/csr-generator/page"),
  "css-animation-generator": () => import("@tool/css-animation-generator/page"),
  "css-background-pattern-generator": () =>
    import("@tool/css-background-pattern-generator/page"),
  "css-border-radius-generator": () =>
    import("@tool/css-border-radius-generator/page"),
  "css-box-shadow-generator": () =>
    import("@tool/css-box-shadow-generator/page"),
  "css-button-generator": () => import("@tool/css-button-generator/page"),
  "css-clamp-calculator": () => import("@tool/css-clamp-calculator/page"),
  "css-clip-path-generator": () => import("@tool/css-clip-path-generator/page"),
  "css-cubic-bezier-generator": () =>
    import("@tool/css-cubic-bezier-generator/page"),
  "css-filter-generator": () => import("@tool/css-filter-generator/page"),
  "css-flexbox-generator": () => import("@tool/css-flexbox-generator/page"),
  "css-glassmorphism-generator": () =>
    import("@tool/css-glassmorphism-generator/page"),
  "css-gradient-generator": () => import("@tool/css-gradient-generator/page"),
  "css-grid-generator": () => import("@tool/css-grid-generator/page"),
  "css-specificity-calculator": () =>
    import("@tool/css-specificity-calculator/page"),
  "css-spinner-generator": () => import("@tool/css-spinner-generator/page"),
  "css-text-shadow-generator": () =>
    import("@tool/css-text-shadow-generator/page"),
  "css-transform-generator": () => import("@tool/css-transform-generator/page"),
  "csv-column-redactor": () => import("@tool/csv-column-redactor/page"),
  "csv-data-profiler": () => import("@tool/csv-data-profiler/page"),
  "csv-delimiter-converter": () => import("@tool/csv-delimiter-converter/page"),
  "csv-duplicate-remover": () => import("@tool/csv-duplicate-remover/page"),
  "csv-editor": () => import("@tool/csv-editor/page"),
  "csv-excel-coordinate-map": () =>
    import("@tool/csv-excel-coordinate-map/page"),
  "csv-excel-to-sqlite": () => import("@tool/csv-excel-to-sqlite/page"),
  "csv-random-sampler": () => import("@tool/csv-random-sampler/page"),
  "csv-splitter": () => import("@tool/csv-splitter/page"),
  "csv-to-aiken-converter": () => import("@tool/csv-to-aiken-converter/page"),
  "csv-to-anki-converter": () => import("@tool/csv-to-anki-converter/page"),
  "csv-to-gpx-converter": () => import("@tool/csv-to-gpx-converter/page"),
  "csv-to-html-table-converter": () =>
    import("@tool/csv-to-html-table-converter/page"),
  "csv-to-json-converter": () => import("@tool/csv-to-json-converter/page"),
  "csv-to-jsonl-converter": () => import("@tool/csv-to-jsonl-converter/page"),
  "csv-to-kml-converter": () => import("@tool/csv-to-kml-converter/page"),
  "csv-to-latex-table-converter": () =>
    import("@tool/csv-to-latex-table-converter/page"),
  "csv-to-ofx-converter": () => import("@tool/csv-to-ofx-converter/page"),
  "csv-to-parquet-converter": () =>
    import("@tool/csv-to-parquet-converter/page"),
  "csv-to-qif-converter": () => import("@tool/csv-to-qif-converter/page"),
  "csv-to-sql-insert-converter": () =>
    import("@tool/csv-to-sql-insert-converter/page"),
  "csv-to-text-template": () => import("@tool/csv-to-text-template/page"),
  "csv-to-xlsx-converter": () => import("@tool/csv-to-xlsx-converter/page"),
  "csv-to-xml-converter": () => import("@tool/csv-to-xml-converter/page"),
  "csv-transposer": () => import("@tool/csv-transposer/page"),
  "ctr-calculator": () => import("@tool/ctr-calculator/page"),
  "cue-audio-splitter": () => import("@tool/cue-audio-splitter/page"),
  "cuid2-generator": () => import("@tool/cuid2-generator/page"),
  "cups-to-grams-converter": () => import("@tool/cups-to-grams-converter/page"),
  "curl-converter": () => import("@tool/curl-converter/page"),
  "current-network-time": () => import("@tool/current-network-time/page"),
  "current-ratio-calculator": () =>
    import("@tool/current-ratio-calculator/page"),
  "curtain-fabric-calculator": () =>
    import("@tool/curtain-fabric-calculator/page"),
  "customer-acquisition-cost-calculator": () =>
    import("@tool/customer-acquisition-cost-calculator/page"),
  "customer-churn-rate-calculator": () =>
    import("@tool/customer-churn-rate-calculator/page"),
  "customer-lifetime-value-calculator": () =>
    import("@tool/customer-lifetime-value-calculator/page"),
  "cut-list-optimizer": () => import("@tool/cut-list-optimizer/page"),
  "cycling-power-calculator": () =>
    import("@tool/cycling-power-calculator/page"),
  "cycling-power-zone-calculator": () =>
    import("@tool/cycling-power-zone-calculator/page"),
  "cycling-tss-calculator": () => import("@tool/cycling-tss-calculator/page"),
  "darts-scorer": () => import("@tool/darts-scorer/page"),
  "data-uri-to-file-converter": () =>
    import("@tool/data-uri-to-file-converter/page"),
  "date-age-calculator": () => import("@tool/date-age-calculator/page"),
  "date-format-converter": () => import("@tool/date-format-converter/page"),
  "date-list-generator": () => import("@tool/date-list-generator/page"),
  "day-of-year-calculator": () => import("@tool/day-of-year-calculator/page"),
  "dc-circuit-lab": () => import("@tool/dc-circuit-lab/page"),
  "dc-voltage-drop-calculator": () =>
    import("@tool/dc-voltage-drop-calculator/page"),
  "dcf-calculator": () => import("@tool/dcf-calculator/page"),
  "dcp-package-checker": () => import("@tool/dcp-package-checker/page"),
  "dds-ktx2-viewer": () => import("@tool/dds-ktx2-viewer/page"),
  "dead-pixel-test": () => import("@tool/dead-pixel-test/page"),
  "debt-consolidation-calculator": () =>
    import("@tool/debt-consolidation-calculator/page"),
  "debt-payoff-calculator": () => import("@tool/debt-payoff-calculator/page"),
  "debt-to-equity-ratio-calculator": () =>
    import("@tool/debt-to-equity-ratio-calculator/page"),
  "debt-to-income-ratio-calculator": () =>
    import("@tool/debt-to-income-ratio-calculator/page"),
  "decibel-calculator": () => import("@tool/decibel-calculator/page"),
  "deck-board-calculator": () => import("@tool/deck-board-calculator/page"),
  "deepseek-to-markdown": () => import("@tool/deepseek-to-markdown/page"),
  "delta-e-2000-calculator": () => import("@tool/delta-e-2000-calculator/page"),
  "dem-elevation-profile": () => import("@tool/dem-elevation-profile/page"),
  "density-calculator": () => import("@tool/density-calculator/page"),
  "dependency-tree-editor": () => import("@tool/dependency-tree-editor/page"),
  "depreciation-calculator": () => import("@tool/depreciation-calculator/page"),
  "depth-of-field-simulator": () =>
    import("@tool/depth-of-field-simulator/page"),
  "desired-dough-temperature-calculator": () =>
    import("@tool/desired-dough-temperature-calculator/page"),
  "destination-point-calculator": () =>
    import("@tool/destination-point-calculator/page"),
  "device-information": () => import("@tool/device-information/page"),
  "dew-point-calculator": () => import("@tool/dew-point-calculator/page"),
  "dice-probability-calculator": () =>
    import("@tool/dice-probability-calculator/page"),
  "dice-roller": () => import("@tool/dice-roller/page"),
  "dicom-viewer": () => import("@tool/dicom-viewer/page"),
  "dimensional-weight-calculator": () =>
    import("@tool/dimensional-weight-calculator/page"),
  "dipole-antenna-length-calculator": () =>
    import("@tool/dipole-antenna-length-calculator/page"),
  "discord-messages-to-csv": () => import("@tool/discord-messages-to-csv/page"),
  "discord-timestamp-generator": () =>
    import("@tool/discord-timestamp-generator/page"),
  "discount-calculator": () => import("@tool/discount-calculator/page"),
  "distance-and-midpoint-calculator": () =>
    import("@tool/distance-and-midpoint-calculator/page"),
  "dividend-payout-ratio-calculator": () =>
    import("@tool/dividend-payout-ratio-calculator/page"),
  "dividend-reinvestment-calculator": () =>
    import("@tool/dividend-reinvestment-calculator/page"),
  "dividend-yield-calculator": () =>
    import("@tool/dividend-yield-calculator/page"),
  "djvu-to-pdf-converter": () => import("@tool/djvu-to-pdf-converter/page"),
  "djvu-viewer": () => import("@tool/djvu-viewer/page"),
  "dli-calculator": () => import("@tool/dli-calculator/page"),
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
  "document-scan-cleaner": () => import("@tool/document-scan-cleaner/page"),
  "docx-compressor": () => import("@tool/docx-compressor/page"),
  "docx-to-epub-converter": () => import("@tool/docx-to-epub-converter/page"),
  "docx-to-markdown-converter": () =>
    import("@tool/docx-to-markdown-converter/page"),
  "docx-to-txt-converter": () => import("@tool/docx-to-txt-converter/page"),
  "domain-extractor": () => import("@tool/domain-extractor/page"),
  "doppler-effect-calculator": () =>
    import("@tool/doppler-effect-calculator/page"),
  "dot-plot-maker": () => import("@tool/dot-plot-maker/page"),
  "dots-calculator": () => import("@tool/dots-calculator/page"),
  "doubles-rotation-generator": () =>
    import("@tool/doubles-rotation-generator/page"),
  "download-time-calculator": () =>
    import("@tool/download-time-calculator/page"),
  "drill-bit-size-converter": () =>
    import("@tool/drill-bit-size-converter/page"),
  "drip-irrigation-calculator": () =>
    import("@tool/drip-irrigation-calculator/page"),
  "drum-machine": () => import("@tool/drum-machine/page"),
  "drywall-calculator": () => import("@tool/drywall-calculator/page"),
  "dscr-calculator": () => import("@tool/dscr-calculator/page"),
  "duct-velocity-calculator": () =>
    import("@tool/duct-velocity-calculator/page"),
  "duotone-image-generator": () => import("@tool/duotone-image-generator/page"),
  "duplicate-bookmark-remover": () =>
    import("@tool/duplicate-bookmark-remover/page"),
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
  "earnings-per-share-calculator": () =>
    import("@tool/earnings-per-share-calculator/page"),
  "ebitda-calculator": () => import("@tool/ebitda-calculator/page"),
  "ebook-text-html-export": () => import("@tool/ebook-text-html-export/page"),
  "edit-list-to-csv": () => import("@tool/edit-list-to-csv/page"),
  "edpi-calculator": () => import("@tool/edpi-calculator/page"),
  "electricity-cost-calculator": () =>
    import("@tool/electricity-cost-calculator/page"),
  "elo-rating-calculator": () => import("@tool/elo-rating-calculator/page"),
  "email-attachment-extractor": () =>
    import("@tool/email-attachment-extractor/page"),
  "email-content-export": () => import("@tool/email-content-export/page"),
  "email-extractor": () => import("@tool/email-extractor/page"),
  "email-header-analyzer": () => import("@tool/email-header-analyzer/page"),
  "email-signature-generator": () =>
    import("@tool/email-signature-generator/page"),
  "email-to-csv-converter": () => import("@tool/email-to-csv-converter/page"),
  "email-to-pdf-converter": () => import("@tool/email-to-pdf-converter/page"),
  "email-validator": () => import("@tool/email-validator/page"),
  "email-viewer": () => import("@tool/email-viewer/page"),
  "embroidery-file-viewer": () => import("@tool/embroidery-file-viewer/page"),
  "emergency-contact-card-maker": () =>
    import("@tool/emergency-contact-card-maker/page"),
  "emergency-fund-calculator": () =>
    import("@tool/emergency-fund-calculator/page"),
  "eml-to-mbox-converter": () => import("@tool/eml-to-mbox-converter/page"),
  "emoji-picker": () => import("@tool/emoji-picker/page"),
  "engine-compression-ratio-calculator": () =>
    import("@tool/engine-compression-ratio-calculator/page"),
  "engine-displacement-calculator": () =>
    import("@tool/engine-displacement-calculator/page"),
  "enterprise-value-calculator": () =>
    import("@tool/enterprise-value-calculator/page"),
  "env-converter": () => import("@tool/env-converter/page"),
  "env-diff": () => import("@tool/env-diff/page"),
  "envelope-printer": () => import("@tool/envelope-printer/page"),
  "envelope-template-generator": () =>
    import("@tool/envelope-template-generator/page"),
  "eoq-calculator": () => import("@tool/eoq-calculator/page"),
  "epoxy-resin-calculator": () => import("@tool/epoxy-resin-calculator/page"),
  "epsg-coordinate-transformer": () =>
    import("@tool/epsg-coordinate-transformer/page"),
  "epub-metadata-editor": () => import("@tool/epub-metadata-editor/page"),
  "epub-reader": () => import("@tool/epub-reader/page"),
  "epub-to-kepub-converter": () => import("@tool/epub-to-kepub-converter/page"),
  "epub-to-pdf-converter": () => import("@tool/epub-to-pdf-converter/page"),
  "epub-to-word-converter": () => import("@tool/epub-to-word-converter/page"),
  "epub-validator": () => import("@tool/epub-validator/page"),
  "equation-editor": () => import("@tool/equation-editor/page"),
  "equity-dilution-calculator": () =>
    import("@tool/equity-dilution-calculator/page"),
  "equivalent-exposure-calculator": () =>
    import("@tool/equivalent-exposure-calculator/page"),
  "er-diagram-editor": () => import("@tool/er-diagram-editor/page"),
  "error-bar-graph-maker": () => import("@tool/error-bar-graph-maker/page"),
  "eu-vat-number-validator": () => import("@tool/eu-vat-number-validator/page"),
  "ev-charging-time-calculator": () =>
    import("@tool/ev-charging-time-calculator/page"),
  "ev-vs-gas-cost-calculator": () =>
    import("@tool/ev-vs-gas-cost-calculator/page"),
  "excel-column-converter": () => import("@tool/excel-column-converter/page"),
  "excel-comment-extractor": () => import("@tool/excel-comment-extractor/page"),
  "excel-date-converter": () => import("@tool/excel-date-converter/page"),
  "excel-formula-extractor": () => import("@tool/excel-formula-extractor/page"),
  "excel-hyperlink-extractor": () =>
    import("@tool/excel-hyperlink-extractor/page"),
  "excel-to-ofx-converter": () => import("@tool/excel-to-ofx-converter/page"),
  "excel-to-vcf-converter": () => import("@tool/excel-to-vcf-converter/page"),
  "excel-workbook-splitter": () => import("@tool/excel-workbook-splitter/page"),
  "exif-to-csv-converter": () => import("@tool/exif-to-csv-converter/page"),
  "exif-viewer": () => import("@tool/exif-viewer/page"),
  "expected-value-calculator": () =>
    import("@tool/expected-value-calculator/page"),
  "expense-ratio-calculator": () =>
    import("@tool/expense-ratio-calculator/page"),
  "exposure-triangle-practice": () =>
    import("@tool/exposure-triangle-practice/page"),
  "extract-pdf-attachments": () => import("@tool/extract-pdf-attachments/page"),
  "extract-pdf-tables": () => import("@tool/extract-pdf-tables/page"),
  "extruder-calibration-calculator": () =>
    import("@tool/extruder-calibration-calculator/page"),
  "fabric-yardage-calculator": () =>
    import("@tool/fabric-yardage-calculator/page"),
  "fancy-text-generator": () => import("@tool/fancy-text-generator/page"),
  "fatturapa-xml-viewer": () => import("@tool/fatturapa-xml-viewer/page"),
  "favicon-assets-generator": () =>
    import("@tool/favicon-assets-generator/page"),
  "fb2-reader": () => import("@tool/fb2-reader/page"),
  "fb2-to-epub-converter": () => import("@tool/fb2-to-epub-converter/page"),
  "fb2-to-pdf-converter": () => import("@tool/fb2-to-pdf-converter/page"),
  "fbx-viewer": () => import("@tool/fbx-viewer/page"),
  "feet-and-inches-calculator": () =>
    import("@tool/feet-and-inches-calculator/page"),
  "fence-post-calculator": () => import("@tool/fence-post-calculator/page"),
  "fertilizer-calculator": () => import("@tool/fertilizer-calculator/page"),
  "ffmi-calculator": () => import("@tool/ffmi-calculator/page"),
  "file-checksum-verifier": () => import("@tool/file-checksum-verifier/page"),
  "file-list-generator": () => import("@tool/file-list-generator/page"),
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
  "find-and-replace-text": () => import("@tool/find-and-replace-text/page"),
  "find-missing-numbers": () => import("@tool/find-missing-numbers/page"),
  "finger-joint-box-generator": () =>
    import("@tool/finger-joint-box-generator/page"),
  "fire-calculator": () => import("@tool/fire-calculator/page"),
  "firefox-bookmarks-to-html-converter": () =>
    import("@tool/firefox-bookmarks-to-html-converter/page"),
  "firefox-session-tab-extractor": () =>
    import("@tool/firefox-session-tab-extractor/page"),
  "firewood-cord-calculator": () =>
    import("@tool/firewood-cord-calculator/page"),
  "fishers-exact-test-calculator": () =>
    import("@tool/fishers-exact-test-calculator/page"),
  "fit-to-csv-converter": () => import("@tool/fit-to-csv-converter/page"),
  "fit-viewer": () => import("@tool/fit-viewer/page"),
  "fits-viewer": () => import("@tool/fits-viewer/page"),
  "fixed-width-to-csv-converter": () =>
    import("@tool/fixed-width-to-csv-converter/page"),
  "flash-guide-number-calculator": () =>
    import("@tool/flash-guide-number-calculator/page"),
  "flashcard-maker": () => import("@tool/flashcard-maker/page"),
  "flip-a-coin": () => import("@tool/flip-a-coin/page"),
  "flip-video": () => import("@tool/flip-video/page"),
  "floor-plan-measurement": () => import("@tool/floor-plan-measurement/page"),
  "flooring-calculator": () => import("@tool/flooring-calculator/page"),
  "floppy-disk-image-viewer": () =>
    import("@tool/floppy-disk-image-viewer/page"),
  "flying-geese-calculator": () => import("@tool/flying-geese-calculator/page"),
  "focal-length-simulator": () => import("@tool/focal-length-simulator/page"),
  "folder-compare": () => import("@tool/folder-compare/page"),
  "font-file-viewer": () => import("@tool/font-file-viewer/page"),
  "font-glyph-checker": () => import("@tool/font-glyph-checker/page"),
  "font-subset-generator": () => import("@tool/font-subset-generator/page"),
  "font-to-woff2": () => import("@tool/font-to-woff2/page"),
  "football-league-table-calculator": () =>
    import("@tool/football-league-table-calculator/page"),
  "football-tactics-board": () => import("@tool/football-tactics-board/page"),
  "force-calculator": () => import("@tool/force-calculator/page"),
  "fourier-waveform-synthesizer": () =>
    import("@tool/fourier-waveform-synthesizer/page"),
  "fraction-calculator": () => import("@tool/fraction-calculator/page"),
  "free-cash-flow-calculator": () =>
    import("@tool/free-cash-flow-calculator/page"),
  "free-fall-calculator": () => import("@tool/free-fall-calculator/page"),
  "freelance-rate-calculator": () =>
    import("@tool/freelance-rate-calculator/page"),
  "fret-calculator": () => import("@tool/fret-calculator/page"),
  "friction-calculator": () => import("@tool/friction-calculator/page"),
  "friedman-test-calculator": () =>
    import("@tool/friedman-test-calculator/page"),
  "fuel-cost-calculator": () => import("@tool/fuel-cost-calculator/page"),
  "fuel-economy-calculator": () => import("@tool/fuel-economy-calculator/page"),
  "fuel-injector-size-calculator": () =>
    import("@tool/fuel-injector-size-calculator/page"),
  "funnel-chart-maker": () => import("@tool/funnel-chart-maker/page"),
  "fuse-bead-pattern-maker": () => import("@tool/fuse-bead-pattern-maker/page"),
  "gamepad-tester": () => import("@tool/gamepad-tester/page"),
  "gaming-fov-calculator": () => import("@tool/gaming-fov-calculator/page"),
  "gantt-chart-maker": () => import("@tool/gantt-chart-maker/page"),
  "gcd-lcm-calculator": () => import("@tool/gcd-lcm-calculator/page"),
  "gcode-comparison": () => import("@tool/gcode-comparison/page"),
  "gcode-viewer": () => import("@tool/gcode-viewer/page"),
  "gear-ratio-calculator": () => import("@tool/gear-ratio-calculator/page"),
  "geohash-encoder-decoder": () => import("@tool/geohash-encoder-decoder/page"),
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
  "gif-cropper": () => import("@tool/gif-cropper/page"),
  "gif-maker": () => import("@tool/gif-maker/page"),
  "gif-resizer": () => import("@tool/gif-resizer/page"),
  "gif-reverser": () => import("@tool/gif-reverser/page"),
  "gif-speed-changer": () => import("@tool/gif-speed-changer/page"),
  "gif-to-animated-webp-converter": () =>
    import("@tool/gif-to-animated-webp-converter/page"),
  "gif-to-apng-converter": () => import("@tool/gif-to-apng-converter/page"),
  "gini-coefficient-calculator": () =>
    import("@tool/gini-coefficient-calculator/page"),
  "git-patch-viewer": () => import("@tool/git-patch-viewer/page"),
  "github-actions-workflow-validator": () =>
    import("@tool/github-actions-workflow-validator/page"),
  "gitignore-generator": () => import("@tool/gitignore-generator/page"),
  "glb-compressor": () => import("@tool/glb-compressor/page"),
  "glb-to-gltf-converter": () => import("@tool/glb-to-gltf-converter/page"),
  "gltf-to-glb-converter": () => import("@tool/gltf-to-glb-converter/page"),
  "gltf-viewer": () => import("@tool/gltf-viewer/page"),
  "go-sgf-editor": () => import("@tool/go-sgf-editor/page"),
  "golf-scorecard": () => import("@tool/golf-scorecard/page"),
  "goodreads-reading-stats": () => import("@tool/goodreads-reading-stats/page"),
  "google-keep-to-markdown": () => import("@tool/google-keep-to-markdown/page"),
  "google-maps-timeline-to-gpx-converter": () =>
    import("@tool/google-maps-timeline-to-gpx-converter/page"),
  "google-shopping-feed-validator": () =>
    import("@tool/google-shopping-feed-validator/page"),
  "google-tasks-to-csv": () => import("@tool/google-tasks-to-csv/page"),
  "gordon-growth-model-calculator": () =>
    import("@tool/gordon-growth-model-calculator/page"),
  "gpa-calculator": () => import("@tool/gpa-calculator/page"),
  "gpu-information": () => import("@tool/gpu-information/page"),
  "gpx-kml-converter": () => import("@tool/gpx-kml-converter/page"),
  "gpx-privacy-zones": () => import("@tool/gpx-privacy-zones/page"),
  "gpx-time-shifter": () => import("@tool/gpx-time-shifter/page"),
  "gpx-timestamp-generator": () => import("@tool/gpx-timestamp-generator/page"),
  "gpx-to-csv-converter": () => import("@tool/gpx-to-csv-converter/page"),
  "gpx-to-geojson-converter": () =>
    import("@tool/gpx-to-geojson-converter/page"),
  "gpx-track-merge-split": () => import("@tool/gpx-track-merge-split/page"),
  "gpx-track-simplifier": () => import("@tool/gpx-track-simplifier/page"),
  "gpx-track-trimmer": () => import("@tool/gpx-track-trimmer/page"),
  "gpx-viewer": () => import("@tool/gpx-viewer/page"),
  "graph-paper-generator": () => import("@tool/graph-paper-generator/page"),
  "graphql-schema-explorer": () => import("@tool/graphql-schema-explorer/page"),
  "graphviz-dot-previewer": () => import("@tool/graphviz-dot-previewer/page"),
  "grass-seed-calculator": () => import("@tool/grass-seed-calculator/page"),
  "gravel-calculator": () => import("@tool/gravel-calculator/page"),
  "gravitational-force-calculator": () =>
    import("@tool/gravitational-force-calculator/page"),
  "gravitational-potential-energy-calculator": () =>
    import("@tool/gravitational-potential-energy-calculator/page"),
  "gross-margin-markup-calculator": () =>
    import("@tool/gross-margin-markup-calculator/page"),
  "group-expense-calculator": () =>
    import("@tool/group-expense-calculator/page"),
  "grout-calculator": () => import("@tool/grout-calculator/page"),
  "gs1-barcode-parser": () => import("@tool/gs1-barcode-parser/page"),
  "gs1-check-digit-calculator": () =>
    import("@tool/gs1-check-digit-calculator/page"),
  "gtfs-viewer": () => import("@tool/gtfs-viewer/page"),
  "guitar-chord-finder": () => import("@tool/guitar-chord-finder/page"),
  "guitar-pro-viewer": () => import("@tool/guitar-pro-viewer/page"),
  "guitar-scale-finder": () => import("@tool/guitar-scale-finder/page"),
  "guitar-tab-editor": () => import("@tool/guitar-tab-editor/page"),
  "gzip-file-compressor": () => import("@tool/gzip-file-compressor/page"),
  "habit-tracker": () => import("@tool/habit-tracker/page"),
  "half-life-calculator": () => import("@tool/half-life-calculator/page"),
  "half-square-triangle-calculator": () =>
    import("@tool/half-square-triangle-calculator/page"),
  "halftone-image-generator": () =>
    import("@tool/halftone-image-generator/page"),
  "har-analyzer": () => import("@tool/har-analyzer/page"),
  "har-compare": () => import("@tool/har-compare/page"),
  "har-sanitizer": () => import("@tool/har-sanitizer/page"),
  "har-to-csv-converter": () => import("@tool/har-to-csv-converter/page"),
  "hba1c-converter": () => import("@tool/hba1c-converter/page"),
  "hdf5-viewer": () => import("@tool/hdf5-viewer/page"),
  "hdr-image-viewer": () => import("@tool/hdr-image-viewer/page"),
  "headphone-power-calculator": () =>
    import("@tool/headphone-power-calculator/page"),
  "heart-rate-zone-calculator": () =>
    import("@tool/heart-rate-zone-calculator/page"),
  "heat-index-calculator": () => import("@tool/heat-index-calculator/page"),
  "heat-sink-calculator": () => import("@tool/heat-sink-calculator/page"),
  "heatmap-maker": () => import("@tool/heatmap-maker/page"),
  "hex-editor": () => import("@tool/hex-editor/page"),
  "hid-report-viewer": () => import("@tool/hid-report-viewer/page"),
  "highwayhash-hash-text-or-file": () =>
    import("@tool/highwayhash-hash-text-or-file/page"),
  "hiking-time-calculator": () => import("@tool/hiking-time-calculator/page"),
  "histogram-maker": () => import("@tool/histogram-maker/page"),
  "hmac-generator": () => import("@tool/hmac-generator/page"),
  "home-affordability-calculator": () =>
    import("@tool/home-affordability-calculator/page"),
  "home-sale-proceeds-calculator": () =>
    import("@tool/home-sale-proceeds-calculator/page"),
  "hookes-law-calculator": () => import("@tool/hookes-law-calculator/page"),
  "horsepower-calculator": () => import("@tool/horsepower-calculator/page"),
  "hourly-to-salary-calculator": () =>
    import("@tool/hourly-to-salary-calculator/page"),
  "hreflang-checker": () => import("@tool/hreflang-checker/page"),
  "html-color-names": () => import("@tool/html-color-names/page"),
  "html-entity-encoder-decoder": () =>
    import("@tool/html-entity-encoder-decoder/page"),
  "html-link-extractor": () => import("@tool/html-link-extractor/page"),
  "html-to-csv-converter": () => import("@tool/html-to-csv-converter/page"),
  "html-to-markdown-converter": () =>
    import("@tool/html-to-markdown-converter/page"),
  "html-to-pdf-converter": () => import("@tool/html-to-pdf-converter/page"),
  "html-to-png-converter": () => import("@tool/html-to-png-converter/page"),
  "html-to-text-converter": () => import("@tool/html-to-text-converter/page"),
  "html-viewer": () => import("@tool/html-viewer/page"),
  "http-cache-header-analyzer": () =>
    import("@tool/http-cache-header-analyzer/page"),
  "http-status-code-lookup": () => import("@tool/http-status-code-lookup/page"),
  "hwp-text-extractor": () => import("@tool/hwp-text-extractor/page"),
  "hwp-to-image-converter": () => import("@tool/hwp-to-image-converter/page"),
  "hwp-to-pdf-converter": () => import("@tool/hwp-to-pdf-converter/page"),
  "hwp-viewer": () => import("@tool/hwp-viewer/page"),
  "hydraulic-cylinder-force-calculator": () =>
    import("@tool/hydraulic-cylinder-force-calculator/page"),
  "hydrometer-temperature-correction": () =>
    import("@tool/hydrometer-temperature-correction/page"),
  "hydrostatic-pressure-calculator": () =>
    import("@tool/hydrostatic-pressure-calculator/page"),
  "iban-validator": () => import("@tool/iban-validator/page"),
  "ical-event-generator": () => import("@tool/ical-event-generator/page"),
  "ics-calendar-viewer": () => import("@tool/ics-calendar-viewer/page"),
  "ics-csv-converter": () => import("@tool/ics-csv-converter/page"),
  "ics-merger": () => import("@tool/ics-merger/page"),
  "id-photo-maker": () => import("@tool/id-photo-maker/page"),
  "ideal-gas-law-calculator": () =>
    import("@tool/ideal-gas-law-calculator/page"),
  "ifc-viewer": () => import("@tool/ifc-viewer/page"),
  "iges-to-step-converter": () => import("@tool/iges-to-step-converter/page"),
  "iges-viewer": () => import("@tool/iges-viewer/page"),
  "image-annotator": () => import("@tool/image-annotator/page"),
  "image-background-remover": () =>
    import("@tool/image-background-remover/page"),
  "image-brightness-contrast": () =>
    import("@tool/image-brightness-contrast/page"),
  "image-color-replacer": () => import("@tool/image-color-replacer/page"),
  "image-combiner": () => import("@tool/image-combiner/page"),
  "image-comparator": () => import("@tool/image-comparator/page"),
  "image-cropper": () => import("@tool/image-cropper/page"),
  "image-dithering": () => import("@tool/image-dithering/page"),
  "image-dpi-changer": () => import("@tool/image-dpi-changer/page"),
  "image-histogram": () => import("@tool/image-histogram/page"),
  "image-metadata-cleaner": () => import("@tool/image-metadata-cleaner/page"),
  "image-opacity": () => import("@tool/image-opacity/page"),
  "image-palette-extractor": () => import("@tool/image-palette-extractor/page"),
  "image-perspective-corrector": () =>
    import("@tool/image-perspective-corrector/page"),
  "image-redactor": () => import("@tool/image-redactor/page"),
  "image-resizer": () => import("@tool/image-resizer/page"),
  "image-sharpener": () => import("@tool/image-sharpener/page"),
  "image-size-compressor": () => import("@tool/image-size-compressor/page"),
  "image-splitter": () => import("@tool/image-splitter/page"),
  "image-to-ascii-art": () => import("@tool/image-to-ascii-art/page"),
  "image-to-avif-converter": () => import("@tool/image-to-avif-converter/page"),
  "image-to-bmp-converter": () => import("@tool/image-to-bmp-converter/page"),
  "image-to-excel-converter": () =>
    import("@tool/image-to-excel-converter/page"),
  "image-to-ico": () => import("@tool/image-to-ico/page"),
  "image-to-jpg-converter": () => import("@tool/image-to-jpg-converter/page"),
  "image-to-pdf-converter": () => import("@tool/image-to-pdf-converter/page"),
  "image-to-png-converter": () => import("@tool/image-to-png-converter/page"),
  "image-to-pptx-converter": () => import("@tool/image-to-pptx-converter/page"),
  "image-to-text-converter": () => import("@tool/image-to-text-converter/page"),
  "image-to-tiff-converter": () => import("@tool/image-to-tiff-converter/page"),
  "image-to-webp-converter": () => import("@tool/image-to-webp-converter/page"),
  "image-vectorizer": () => import("@tool/image-vectorizer/page"),
  "image-viewer": () => import("@tool/image-viewer/page"),
  "image-watermark": () => import("@tool/image-watermark/page"),
  "images-to-cbz-converter": () => import("@tool/images-to-cbz-converter/page"),
  "imei-validator": () => import("@tool/imei-validator/page"),
  "impulse-and-momentum-calculator": () =>
    import("@tool/impulse-and-momentum-calculator/page"),
  "inclined-plane-calculator": () =>
    import("@tool/inclined-plane-calculator/page"),
  "inflation-calculator": () => import("@tool/inflation-calculator/page"),
  "instagram-followers-checker": () =>
    import("@tool/instagram-followers-checker/page"),
  "instagram-messages-to-csv": () =>
    import("@tool/instagram-messages-to-csv/page"),
  "intel-hex-to-bin": () => import("@tool/intel-hex-to-bin/page"),
  "interest-coverage-ratio-calculator": () =>
    import("@tool/interest-coverage-ratio-calculator/page"),
  "interest-only-loan-calculator": () =>
    import("@tool/interest-only-loan-calculator/page"),
  "interleave-pdf-pages": () => import("@tool/interleave-pdf-pages/page"),
  "interval-ear-training": () => import("@tool/interval-ear-training/page"),
  "interval-timer": () => import("@tool/interval-timer/page"),
  "inventory-turnover-calculator": () =>
    import("@tool/inventory-turnover-calculator/page"),
  "invert-image-colors": () => import("@tool/invert-image-colors/page"),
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
  "irr-calculator": () => import("@tool/irr-calculator/page"),
  "isbn-validator": () => import("@tool/isbn-validator/page"),
  "iso-viewer": () => import("@tool/iso-viewer/page"),
  "iso-week-number-calculator": () =>
    import("@tool/iso-week-number-calculator/page"),
  "isometric-paper-generator": () =>
    import("@tool/isometric-paper-generator/page"),
  "isz-to-iso-converter": () => import("@tool/isz-to-iso-converter/page"),
  "itunes-xml-to-csv": () => import("@tool/itunes-xml-to-csv/page"),
  "jmespath-tester": () => import("@tool/jmespath-tester/page"),
  "job-offer-comparison-calculator": () =>
    import("@tool/job-offer-comparison-calculator/page"),
  "join-csv-files": () => import("@tool/join-csv-files/page"),
  "json-diff-path": () => import("@tool/json-diff-path/page"),
  "json-file-splitter": () => import("@tool/json-file-splitter/page"),
  "json-flattener": () => import("@tool/json-flattener/page"),
  "json-formatter": () => import("@tool/json-formatter/page"),
  "json-jsonl-converter": () => import("@tool/json-jsonl-converter/page"),
  "json-key-sorter": () => import("@tool/json-key-sorter/page"),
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
  "json-to-csharp": () => import("@tool/json-to-csharp/page"),
  "json-to-csv-converter": () => import("@tool/json-to-csv-converter/page"),
  "json-to-dart": () => import("@tool/json-to-dart/page"),
  "json-to-excel-converter": () => import("@tool/json-to-excel-converter/page"),
  "json-to-go-struct": () => import("@tool/json-to-go-struct/page"),
  "json-to-html-table-converter": () =>
    import("@tool/json-to-html-table-converter/page"),
  "json-to-java": () => import("@tool/json-to-java/page"),
  "json-to-kotlin": () => import("@tool/json-to-kotlin/page"),
  "json-to-markdown-table-converter": () =>
    import("@tool/json-to-markdown-table-converter/page"),
  "json-to-php-array": () => import("@tool/json-to-php-array/page"),
  "json-to-pydantic": () => import("@tool/json-to-pydantic/page"),
  "json-to-python-dict": () => import("@tool/json-to-python-dict/page"),
  "json-to-rust": () => import("@tool/json-to-rust/page"),
  "json-to-sql-insert-converter": () =>
    import("@tool/json-to-sql-insert-converter/page"),
  "json-to-swift": () => import("@tool/json-to-swift/page"),
  "json-to-toml-converter": () => import("@tool/json-to-toml-converter/page"),
  "json-to-typescript-zod": () => import("@tool/json-to-typescript-zod/page"),
  "json-to-xml-converter": () => import("@tool/json-to-xml-converter/page"),
  "json-to-yaml-converter": () => import("@tool/json-to-yaml-converter/page"),
  "json-translation-checker": () =>
    import("@tool/json-translation-checker/page"),
  "jsonl-to-csv-converter": () => import("@tool/jsonl-to-csv-converter/page"),
  "jsonl-viewer": () => import("@tool/jsonl-viewer/page"),
  "jsonpath-tester": () => import("@tool/jsonpath-tester/page"),
  "junit-xml-viewer": () => import("@tool/junit-xml-viewer/page"),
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
  "kindle-clippings-to-markdown": () =>
    import("@tool/kindle-clippings-to-markdown/page"),
  "kinetic-energy-calculator": () =>
    import("@tool/kinetic-energy-calculator/page"),
  "kml-geojson-converter": () => import("@tool/kml-geojson-converter/page"),
  "kml-kmz-converter": () => import("@tool/kml-kmz-converter/page"),
  "kml-to-csv-converter": () => import("@tool/kml-to-csv-converter/page"),
  "kml-viewer": () => import("@tool/kml-viewer/page"),
  "knitting-crochet-chart-maker": () =>
    import("@tool/knitting-crochet-chart-maker/page"),
  "knitting-gauge-calculator": () =>
    import("@tool/knitting-gauge-calculator/page"),
  "knitting-increase-decrease-calculator": () =>
    import("@tool/knitting-increase-decrease-calculator/page"),
  "korean-romanization": () => import("@tool/korean-romanization/page"),
  "kra-viewer": () => import("@tool/kra-viewer/page"),
  "kruskal-wallis-test-calculator": () =>
    import("@tool/kruskal-wallis-test-calculator/page"),
  "ksuid-generator": () => import("@tool/ksuid-generator/page"),
  "kubernetes-yaml-validator": () =>
    import("@tool/kubernetes-yaml-validator/page"),
  "landed-cost-calculator": () => import("@tool/landed-cost-calculator/page"),
  "las-laz-point-cloud-thinner": () =>
    import("@tool/las-laz-point-cloud-thinner/page"),
  "las-laz-viewer": () => import("@tool/las-laz-viewer/page"),
  "laser-cut-file-checker": () => import("@tool/laser-cut-file-checker/page"),
  "latex-previewer": () => import("@tool/latex-previewer/page"),
  "latex-to-mathml-converter": () =>
    import("@tool/latex-to-mathml-converter/page"),
  "latitude-longitude-distance-calculator": () =>
    import("@tool/latitude-longitude-distance-calculator/page"),
  "lc-resonant-frequency-calculator": () =>
    import("@tool/lc-resonant-frequency-calculator/page"),
  "lcov-viewer": () => import("@tool/lcov-viewer/page"),
  "led-resistor-calculator": () => import("@tool/led-resistor-calculator/page"),
  "legacy-motorola-system-key-generator": () =>
    import("@tool/legacy-motorola-system-key-generator/page"),
  "letterboxd-stats": () => import("@tool/letterboxd-stats/page"),
  "lighting-diagram-editor": () => import("@tool/lighting-diagram-editor/page"),
  "line-animated-sticker-checker": () =>
    import("@tool/line-animated-sticker-checker/page"),
  "line-graph-maker": () => import("@tool/line-graph-maker/page"),
  "linear-cut-list-optimizer": () =>
    import("@tool/linear-cut-list-optimizer/page"),
  "linear-interpolation-calculator": () =>
    import("@tool/linear-interpolation-calculator/page"),
  "linear-regression-calculator": () =>
    import("@tool/linear-regression-calculator/page"),
  "linear-system-solver": () => import("@tool/linear-system-solver/page"),
  "linear-thermal-expansion-calculator": () =>
    import("@tool/linear-thermal-expansion-calculator/page"),
  "lined-paper-generator": () => import("@tool/lined-paper-generator/page"),
  "list-combination-generator": () =>
    import("@tool/list-combination-generator/page"),
  "list-comparer": () => import("@tool/list-comparer/page"),
  "list-randomizer": () => import("@tool/list-randomizer/page"),
  "list-to-regex": () => import("@tool/list-to-regex/page"),
  "lithophane-maker": () => import("@tool/lithophane-maker/page"),
  "lm317-calculator": () => import("@tool/lm317-calculator/page"),
  "loading-meter-calculator": () =>
    import("@tool/loading-meter-calculator/page"),
  "loan-amortization-calculator": () =>
    import("@tool/loan-amortization-calculator/page"),
  "loan-apr-calculator": () => import("@tool/loan-apr-calculator/page"),
  "loan-comparison-calculator": () =>
    import("@tool/loan-comparison-calculator/page"),
  "loan-interest-rate-calculator": () =>
    import("@tool/loan-interest-rate-calculator/page"),
  "loan-payoff-calculator": () => import("@tool/loan-payoff-calculator/page"),
  "loan-to-value-calculator": () =>
    import("@tool/loan-to-value-calculator/page"),
  "local-font-book": () => import("@tool/local-font-book/page"),
  "local-network-file-transfer": () =>
    import("@tool/local-network-file-transfer/page"),
  "logic-circuit-simulator": () => import("@tool/logic-circuit-simulator/page"),
  "long-division-calculator": () =>
    import("@tool/long-division-calculator/page"),
  "long-multiplication-calculator": () =>
    import("@tool/long-multiplication-calculator/page"),
  "lorem-ipsum-generator": () => import("@tool/lorem-ipsum-generator/page"),
  "lossless-audio-converter": () =>
    import("@tool/lossless-audio-converter/page"),
  "lost-pet-flyer-maker": () => import("@tool/lost-pet-flyer-maker/page"),
  "ltspice-raw-viewer": () => import("@tool/ltspice-raw-viewer/page"),
  "lut-preview": () => import("@tool/lut-preview/page"),
  "m3u-path-converter": () => import("@tool/m3u-path-converter/page"),
  "m3u-to-csv-converter": () => import("@tool/m3u-to-csv-converter/page"),
  "mac-address-block-lookup": () =>
    import("@tool/mac-address-block-lookup/page"),
  "mac-address-formatter": () => import("@tool/mac-address-formatter/page"),
  "mac-address-lookup": () => import("@tool/mac-address-lookup/page"),
  "mac-address-to-ipv6-link-local-address-converter": () =>
    import("@tool/mac-address-to-ipv6-link-local-address-converter/page"),
  "mac-address-vendor-lookup": () =>
    import("@tool/mac-address-vendor-lookup/page"),
  "mac-to-ipv6-eui-64-converter": () =>
    import("@tool/mac-to-ipv6-eui-64-converter/page"),
  "macros-to-calories-calculator": () =>
    import("@tool/macros-to-calories-calculator/page"),
  "magnet-link-viewer": () => import("@tool/magnet-link-viewer/page"),
  "maidenhead-grid-locator": () => import("@tool/maidenhead-grid-locator/page"),
  "mailing-label-printer": () => import("@tool/mailing-label-printer/page"),
  "mailto-link-generator": () => import("@tool/mailto-link-generator/page"),
  "mann-whitney-u-test-calculator": () =>
    import("@tool/mann-whitney-u-test-calculator/page"),
  "markdown-html-to-epub-converter": () =>
    import("@tool/markdown-html-to-epub-converter/page"),
  "markdown-local-link-checker": () =>
    import("@tool/markdown-local-link-checker/page"),
  "markdown-previewer": () => import("@tool/markdown-previewer/page"),
  "markdown-table-editor": () => import("@tool/markdown-table-editor/page"),
  "markdown-to-csv-converter": () =>
    import("@tool/markdown-to-csv-converter/page"),
  "markdown-to-html-converter": () =>
    import("@tool/markdown-to-html-converter/page"),
  "markdown-to-pdf-converter": () =>
    import("@tool/markdown-to-pdf-converter/page"),
  "markdown-to-slack": () => import("@tool/markdown-to-slack/page"),
  "markdown-to-text-converter": () =>
    import("@tool/markdown-to-text-converter/page"),
  "markdown-to-word-converter": () =>
    import("@tool/markdown-to-word-converter/page"),
  "markdown-toc-generator": () => import("@tool/markdown-toc-generator/page"),
  "math-worksheet-generator": () =>
    import("@tool/math-worksheet-generator/page"),
  "matrix-calculator": () => import("@tool/matrix-calculator/page"),
  "maze-generator": () => import("@tool/maze-generator/page"),
  "mbox-to-csv-converter": () => import("@tool/mbox-to-csv-converter/page"),
  "mbox-to-eml-converter": () => import("@tool/mbox-to-eml-converter/page"),
  "mbox-viewer": () => import("@tool/mbox-viewer/page"),
  "mbtiles-to-pmtiles-converter": () =>
    import("@tool/mbtiles-to-pmtiles-converter/page"),
  "mbtiles-viewer": () => import("@tool/mbtiles-viewer/page"),
  "mcnemar-test-calculator": () => import("@tool/mcnemar-test-calculator/page"),
  "md4-hash-text-or-file": () => import("@tool/md4-hash-text-or-file/page"),
  "md5-hash-text-or-file": () => import("@tool/md5-hash-text-or-file/page"),
  "mdf-to-iso-converter": () => import("@tool/mdf-to-iso-converter/page"),
  "mdf-viewer": () => import("@tool/mdf-viewer/page"),
  "media-info-viewer": () => import("@tool/media-info-viewer/page"),
  "meeting-cost-calculator": () => import("@tool/meeting-cost-calculator/page"),
  "meeting-time-planner": () => import("@tool/meeting-time-planner/page"),
  "meme-generator": () => import("@tool/meme-generator/page"),
  "merge-csv-files": () => import("@tool/merge-csv-files/page"),
  "merge-excel-files": () => import("@tool/merge-excel-files/page"),
  "merge-json-files": () => import("@tool/merge-json-files/page"),
  "merge-text-files": () => import("@tool/merge-text-files/page"),
  "merge-text-line-by-line": () => import("@tool/merge-text-line-by-line/page"),
  "mermaid-previewer": () => import("@tool/mermaid-previewer/page"),
  "mermaid-to-image-converter": () =>
    import("@tool/mermaid-to-image-converter/page"),
  "mermaid-to-pdf-converter": () =>
    import("@tool/mermaid-to-pdf-converter/page"),
  "mesh-inspector": () => import("@tool/mesh-inspector/page"),
  "mesh-simplifier": () => import("@tool/mesh-simplifier/page"),
  "meta-tag-generator": () => import("@tool/meta-tag-generator/page"),
  "metal-weight-calculator": () => import("@tool/metal-weight-calculator/page"),
  metronome: () => import("@tool/metronome/page"),
  "mhtml-to-html-converter": () => import("@tool/mhtml-to-html-converter/page"),
  "mhtml-to-pdf-converter": () => import("@tool/mhtml-to-pdf-converter/page"),
  "mhtml-viewer": () => import("@tool/mhtml-viewer/page"),
  "microphone-test": () => import("@tool/microphone-test/page"),
  "microsoft-word-to-pdf-converter": () =>
    import("@tool/microsoft-word-to-pdf-converter/page"),
  "microsoft-word-viewer": () => import("@tool/microsoft-word-viewer/page"),
  "microwave-time-converter": () =>
    import("@tool/microwave-time-converter/page"),
  "midi-merger-splitter": () => import("@tool/midi-merger-splitter/page"),
  "midi-monitor": () => import("@tool/midi-monitor/page"),
  "midi-player": () => import("@tool/midi-player/page"),
  "midi-to-musicxml-converter": () =>
    import("@tool/midi-to-musicxml-converter/page"),
  "midi-to-sheet-music": () => import("@tool/midi-to-sheet-music/page"),
  "midi-to-wav-converter": () => import("@tool/midi-to-wav-converter/page"),
  "midi-transposer": () => import("@tool/midi-transposer/page"),
  "mileage-reimbursement-calculator": () =>
    import("@tool/mileage-reimbursement-calculator/page"),
  "milling-speeds-and-feeds-calculator": () =>
    import("@tool/milling-speeds-and-feeds-calculator/page"),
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
  "monthly-attendance-sheet": () =>
    import("@tool/monthly-attendance-sheet/page"),
  "monthly-budget-calculator": () =>
    import("@tool/monthly-budget-calculator/page"),
  "moon-phase-calculator": () => import("@tool/moon-phase-calculator/page"),
  "morse-code-converter": () => import("@tool/morse-code-converter/page"),
  "mortgage-calculator": () => import("@tool/mortgage-calculator/page"),
  "mortgage-recast-calculator": () =>
    import("@tool/mortgage-recast-calculator/page"),
  "mouse-sensitivity-converter": () =>
    import("@tool/mouse-sensitivity-converter/page"),
  "mouse-tester": () => import("@tool/mouse-tester/page"),
  "mov-to-mp4-converter": () => import("@tool/mov-to-mp4-converter/page"),
  "mp3-tag-editor": () => import("@tool/mp3-tag-editor/page"),
  "mp4-subtitle-extractor": () => import("@tool/mp4-subtitle-extractor/page"),
  "mp4-to-mp3-converter": () => import("@tool/mp4-to-mp3-converter/page"),
  "msg-emlx-to-eml-converter": () =>
    import("@tool/msg-emlx-to-eml-converter/page"),
  "mt940-to-csv-converter": () => import("@tool/mt940-to-csv-converter/page"),
  "mulch-calculator": () => import("@tool/mulch-calculator/page"),
  "multiplication-chart": () => import("@tool/multiplication-chart/page"),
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
  "name-tracing-worksheet-generator": () =>
    import("@tool/name-tracing-worksheet-generator/page"),
  "nanoid-generator": () => import("@tool/nanoid-generator/page"),
  "nato-phonetic-alphabet-translator": () =>
    import("@tool/nato-phonetic-alphabet-translator/page"),
  "nd-filter-calculator": () => import("@tool/nd-filter-calculator/page"),
  "net-effective-rent-calculator": () =>
    import("@tool/net-effective-rent-calculator/page"),
  "net-promoter-score-calculator": () =>
    import("@tool/net-promoter-score-calculator/page"),
  "net-worth-calculator": () => import("@tool/net-worth-calculator/page"),
  "netcdf-classic-viewer": () => import("@tool/netcdf-classic-viewer/page"),
  "netflix-viewing-stats": () => import("@tool/netflix-viewing-stats/page"),
  "nfo-viewer": () => import("@tool/nfo-viewer/page"),
  "nft-metadata-batch-checker": () =>
    import("@tool/nft-metadata-batch-checker/page"),
  "nft-metadata-viewer": () => import("@tool/nft-metadata-viewer/page"),
  "nifti-viewer": () => import("@tool/nifti-viewer/page"),
  "nmea-to-gpx-converter": () => import("@tool/nmea-to-gpx-converter/page"),
  "no-crop-image-resizer": () => import("@tool/no-crop-image-resizer/page"),
  "noise-exposure-calculator": () =>
    import("@tool/noise-exposure-calculator/page"),
  "normal-map-generator": () => import("@tool/normal-map-generator/page"),
  "note-frequency-calculator": () =>
    import("@tool/note-frequency-calculator/page"),
  "notebook-export": () => import("@tool/notebook-export/page"),
  "notebook-viewer": () => import("@tool/notebook-viewer/page"),
  "npm-semver-range-checker": () =>
    import("@tool/npm-semver-range-checker/page"),
  "npv-calculator": () => import("@tool/npv-calculator/page"),
  "number-base-converter": () => import("@tool/number-base-converter/page"),
  "number-extractor": () => import("@tool/number-extractor/page"),
  "number-line-generator": () => import("@tool/number-line-generator/page"),
  "number-list-generator": () => import("@tool/number-list-generator/page"),
  "number-to-words": () => import("@tool/number-to-words/page"),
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
  "oee-calculator": () => import("@tool/oee-calculator/page"),
  "ofd-invoice-extractor": () => import("@tool/ofd-invoice-extractor/page"),
  "ofd-to-pdf-converter": () => import("@tool/ofd-to-pdf-converter/page"),
  "ofd-viewer": () => import("@tool/ofd-viewer/page"),
  "office-media-extractor": () => import("@tool/office-media-extractor/page"),
  "ofx-to-excel": () => import("@tool/ofx-to-excel/page"),
  "ohms-law-calculator": () => import("@tool/ohms-law-calculator/page"),
  "one-rep-max-calculator": () => import("@tool/one-rep-max-calculator/page"),
  "one-sample-t-test-calculator": () =>
    import("@tool/one-sample-t-test-calculator/page"),
  "one-way-anova-calculator": () =>
    import("@tool/one-way-anova-calculator/page"),
  "online-alarm-clock": () => import("@tool/online-alarm-clock/page"),
  "online-chess-clock": () => import("@tool/online-chess-clock/page"),
  "online-clock": () => import("@tool/online-clock/page"),
  "online-notepad": () => import("@tool/online-notepad/page"),
  "online-piano": () => import("@tool/online-piano/page"),
  "online-protractor": () => import("@tool/online-protractor/page"),
  "online-ruler": () => import("@tool/online-ruler/page"),
  "online-scoreboard": () => import("@tool/online-scoreboard/page"),
  "online-signature-maker": () => import("@tool/online-signature-maker/page"),
  "online-teleprompter": () => import("@tool/online-teleprompter/page"),
  "online-to-do-list": () => import("@tool/online-to-do-list/page"),
  "online-whiteboard": () => import("@tool/online-whiteboard/page"),
  "op-amp-gain-calculator": () => import("@tool/op-amp-gain-calculator/page"),
  "open-channel-flow-calculator": () =>
    import("@tool/open-channel-flow-calculator/page"),
  "openapi-diff": () => import("@tool/openapi-diff/page"),
  "openapi-to-typescript-converter": () =>
    import("@tool/openapi-to-typescript-converter/page"),
  "openapi-viewer": () => import("@tool/openapi-viewer/page"),
  "openpgp-signature-verifier": () =>
    import("@tool/openpgp-signature-verifier/page"),
  "opml-editor": () => import("@tool/opml-editor/page"),
  "options-profit-calculator": () =>
    import("@tool/options-profit-calculator/page"),
  "orbital-diagram-practice": () =>
    import("@tool/orbital-diagram-practice/page"),
  "org-chart-maker": () => import("@tool/org-chart-maker/page"),
  "osm-pbf-preview": () => import("@tool/osm-pbf-preview/page"),
  "oven-temperature-converter": () =>
    import("@tool/oven-temperature-converter/page"),
  "oven-to-air-fryer-converter": () =>
    import("@tool/oven-to-air-fryer-converter/page"),
  "overtime-pay-calculator": () => import("@tool/overtime-pay-calculator/page"),
  "packing-slip-generator": () => import("@tool/packing-slip-generator/page"),
  "paint-calculator": () => import("@tool/paint-calculator/page"),
  "paired-t-test-calculator": () =>
    import("@tool/paired-t-test-calculator/page"),
  "pallet-calculator": () => import("@tool/pallet-calculator/page"),
  "paper-size-comparison": () => import("@tool/paper-size-comparison/page"),
  "paper-weight-calculator": () => import("@tool/paper-weight-calculator/page"),
  "pareto-chart-maker": () => import("@tool/pareto-chart-maker/page"),
  "parquet-viewer": () => import("@tool/parquet-viewer/page"),
  "password-strength-checker": () =>
    import("@tool/password-strength-checker/page"),
  "paver-calculator": () => import("@tool/paver-calculator/page"),
  "pay-raise-calculator": () => import("@tool/pay-raise-calculator/page"),
  "payback-period-calculator": () =>
    import("@tool/payback-period-calculator/page"),
  "payday-calendar-generator": () =>
    import("@tool/payday-calendar-generator/page"),
  "payment-processing-fee-calculator": () =>
    import("@tool/payment-processing-fee-calculator/page"),
  "pbkdf2-key-derivation": () => import("@tool/pbkdf2-key-derivation/page"),
  "pcap-viewer": () => import("@tool/pcap-viewer/page"),
  "pcb-bom-cpl-checker": () => import("@tool/pcb-bom-cpl-checker/page"),
  "pcb-trace-width-calculator": () =>
    import("@tool/pcb-trace-width-calculator/page"),
  "pdf-bates-numbering": () => import("@tool/pdf-bates-numbering/page"),
  "pdf-bleed-checker": () => import("@tool/pdf-bleed-checker/page"),
  "pdf-booklet-pages-per-sheet": () =>
    import("@tool/pdf-booklet-pages-per-sheet/page"),
  "pdf-bookmark-editor": () => import("@tool/pdf-bookmark-editor/page"),
  "pdf-color-page-counter": () => import("@tool/pdf-color-page-counter/page"),
  "pdf-comment-extractor": () => import("@tool/pdf-comment-extractor/page"),
  "pdf-compatible-ai-viewer": () =>
    import("@tool/pdf-compatible-ai-viewer/page"),
  "pdf-compressor": () => import("@tool/pdf-compressor/page"),
  "pdf-font-checker": () => import("@tool/pdf-font-checker/page"),
  "pdf-font-extractor": () => import("@tool/pdf-font-extractor/page"),
  "pdf-form-filler": () => import("@tool/pdf-form-filler/page"),
  "pdf-form-to-excel": () => import("@tool/pdf-form-to-excel/page"),
  "pdf-image-extractor": () => import("@tool/pdf-image-extractor/page"),
  "pdf-info-viewer": () => import("@tool/pdf-info-viewer/page"),
  "pdf-link-extractor": () => import("@tool/pdf-link-extractor/page"),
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
  "pdf-to-long-image": () => import("@tool/pdf-to-long-image/page"),
  "pdf-to-markdown-converter": () =>
    import("@tool/pdf-to-markdown-converter/page"),
  "pdf-to-pdfa-converter": () => import("@tool/pdf-to-pdfa-converter/page"),
  "pdf-to-pptx-converter": () => import("@tool/pdf-to-pptx-converter/page"),
  "pdf-to-tiff-converter": () => import("@tool/pdf-to-tiff-converter/page"),
  "pdf-viewer": () => import("@tool/pdf-viewer/page"),
  "pdf-watermark": () => import("@tool/pdf-watermark/page"),
  "pe-ratio-calculator": () => import("@tool/pe-ratio-calculator/page"),
  "peg-ratio-calculator": () => import("@tool/peg-ratio-calculator/page"),
  "percent-error-calculator": () =>
    import("@tool/percent-error-calculator/page"),
  "percentage-calculator": () => import("@tool/percentage-calculator/page"),
  "percentage-change-calculator": () =>
    import("@tool/percentage-change-calculator/page"),
  "period-calculator": () => import("@tool/period-calculator/page"),
  "periodic-table": () => import("@tool/periodic-table/page"),
  "permutation-combination-calculator": () =>
    import("@tool/permutation-combination-calculator/page"),
  "pet-food-cost-calculator": () =>
    import("@tool/pet-food-cost-calculator/page"),
  "pet-food-dry-matter-calculator": () =>
    import("@tool/pet-food-dry-matter-calculator/page"),
  "pgp-key-generator": () => import("@tool/pgp-key-generator/page"),
  "phone-number-extractor": () => import("@tool/phone-number-extractor/page"),
  "phone-number-validator": () => import("@tool/phone-number-validator/page"),
  "photo-collage-maker": () => import("@tool/photo-collage-maker/page"),
  "photo-contact-sheet-generator": () =>
    import("@tool/photo-contact-sheet-generator/page"),
  "photo-date-stamp": () => import("@tool/photo-date-stamp/page"),
  "photo-gps-map": () => import("@tool/photo-gps-map/page"),
  "photo-to-pencil-sketch": () => import("@tool/photo-to-pencil-sketch/page"),
  "photon-energy-calculator": () =>
    import("@tool/photon-energy-calculator/page"),
  "phrase-frequency-counter": () =>
    import("@tool/phrase-frequency-counter/page"),
  "piano-chord-finder": () => import("@tool/piano-chord-finder/page"),
  "pickleball-scoreboard": () => import("@tool/pickleball-scoreboard/page"),
  "picture-frame-mat-calculator": () =>
    import("@tool/picture-frame-mat-calculator/page"),
  "picture-spacing-calculator": () =>
    import("@tool/picture-spacing-calculator/page"),
  "pie-chart-maker": () => import("@tool/pie-chart-maker/page"),
  "pipe-flow-rate-calculator": () =>
    import("@tool/pipe-flow-rate-calculator/page"),
  "pipe-pressure-drop-calculator": () =>
    import("@tool/pipe-pressure-drop-calculator/page"),
  "pipe-volume-calculator": () => import("@tool/pipe-volume-calculator/page"),
  "pivot-table-generator": () => import("@tool/pivot-table-generator/page"),
  "pixel-art-editor": () => import("@tool/pixel-art-editor/page"),
  "pizza-dough-calculator": () => import("@tool/pizza-dough-calculator/page"),
  "pizza-party-calculator": () => import("@tool/pizza-party-calculator/page"),
  "place-card-maker": () => import("@tool/place-card-maker/page"),
  "placeholder-image-generator": () =>
    import("@tool/placeholder-image-generator/page"),
  "plant-spacing-calculator": () =>
    import("@tool/plant-spacing-calculator/page"),
  "playback-speed-calculator": () =>
    import("@tool/playback-speed-calculator/page"),
  "plot-digitizer": () => import("@tool/plot-digitizer/page"),
  "plus-code-converter": () => import("@tool/plus-code-converter/page"),
  "ply-to-stl-obj-converter": () =>
    import("@tool/ply-to-stl-obj-converter/page"),
  "ply-viewer": () => import("@tool/ply-viewer/page"),
  "pmtiles-viewer": () => import("@tool/pmtiles-viewer/page"),
  "png-optimizer": () => import("@tool/png-optimizer/page"),
  "png-to-cur-converter": () => import("@tool/png-to-cur-converter/page"),
  "png-to-icns-converter": () => import("@tool/png-to-icns-converter/page"),
  "podcast-chapter-generator": () =>
    import("@tool/podcast-chapter-generator/page"),
  "polygon-area-perimeter-calculator": () =>
    import("@tool/polygon-area-perimeter-calculator/page"),
  "polyline-encoder-decoder": () =>
    import("@tool/polyline-encoder-decoder/page"),
  "pomodoro-timer": () => import("@tool/pomodoro-timer/page"),
  "pond-liner-calculator": () => import("@tool/pond-liner-calculator/page"),
  "pool-pump-run-time-calculator": () =>
    import("@tool/pool-pump-run-time-calculator/page"),
  "pool-salt-calculator": () => import("@tool/pool-salt-calculator/page"),
  "pool-volume-calculator": () => import("@tool/pool-volume-calculator/page"),
  "port-number-lookup": () => import("@tool/port-number-lookup/page"),
  "portfolio-rebalancing-calculator": () =>
    import("@tool/portfolio-rebalancing-calculator/page"),
  "posterize-image": () => import("@tool/posterize-image/page"),
  "power-bank-calculator": () => import("@tool/power-bank-calculator/page"),
  "power-factor-calculator": () => import("@tool/power-factor-calculator/page"),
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
  "pregnancy-due-date-calculator": () =>
    import("@tool/pregnancy-due-date-calculator/page"),
  "presentation-timer": () => import("@tool/presentation-timer/page"),
  "prettier-code-formatter": () => import("@tool/prettier-code-formatter/page"),
  "price-elasticity-of-demand-calculator": () =>
    import("@tool/price-elasticity-of-demand-calculator/page"),
  "price-to-book-ratio-calculator": () =>
    import("@tool/price-to-book-ratio-calculator/page"),
  "prime-factorization-calculator": () =>
    import("@tool/prime-factorization-calculator/page"),
  "print-size-calculator": () => import("@tool/print-size-calculator/page"),
  "printable-3d-shape-nets": () => import("@tool/printable-3d-shape-nets/page"),
  "printable-baby-feeding-and-diaper-log": () =>
    import("@tool/printable-baby-feeding-and-diaper-log/page"),
  "printable-bill-tracker": () => import("@tool/printable-bill-tracker/page"),
  "printable-birthday-calendar": () =>
    import("@tool/printable-birthday-calendar/page"),
  "printable-blood-pressure-log": () =>
    import("@tool/printable-blood-pressure-log/page"),
  "printable-blood-sugar-log": () =>
    import("@tool/printable-blood-sugar-log/page"),
  "printable-checklist-maker": () =>
    import("@tool/printable-checklist-maker/page"),
  "printable-chore-chart": () => import("@tool/printable-chore-chart/page"),
  "printable-circle-templates": () =>
    import("@tool/printable-circle-templates/page"),
  "printable-expense-tracker": () =>
    import("@tool/printable-expense-tracker/page"),
  "printable-family-tree": () => import("@tool/printable-family-tree/page"),
  "printable-flashcard-maker": () =>
    import("@tool/printable-flashcard-maker/page"),
  "printable-fraction-circles": () =>
    import("@tool/printable-fraction-circles/page"),
  "printable-fraction-strips": () =>
    import("@tool/printable-fraction-strips/page"),
  "printable-home-inventory": () =>
    import("@tool/printable-home-inventory/page"),
  "printable-hundreds-chart": () =>
    import("@tool/printable-hundreds-chart/page"),
  "printable-medication-tracker": () =>
    import("@tool/printable-medication-tracker/page"),
  "printable-mileage-log": () => import("@tool/printable-mileage-log/page"),
  "printable-monthly-calendar": () =>
    import("@tool/printable-monthly-calendar/page"),
  "printable-music-practice-log": () =>
    import("@tool/printable-music-practice-log/page"),
  "printable-name-tag-maker": () =>
    import("@tool/printable-name-tag-maker/page"),
  "printable-pace-band": () => import("@tool/printable-pace-band/page"),
  "printable-piano-keyboard": () =>
    import("@tool/printable-piano-keyboard/page"),
  "printable-place-value-chart": () =>
    import("@tool/printable-place-value-chart/page"),
  "printable-protractor": () => import("@tool/printable-protractor/page"),
  "printable-reading-log": () => import("@tool/printable-reading-log/page"),
  "printable-sleep-diary": () => import("@tool/printable-sleep-diary/page"),
  "printable-tape-measure": () => import("@tool/printable-tape-measure/page"),
  "printable-vehicle-maintenance-log": () =>
    import("@tool/printable-vehicle-maintenance-log/page"),
  "printable-weekly-schedule": () =>
    import("@tool/printable-weekly-schedule/page"),
  "printable-weekly-timesheet": () =>
    import("@tool/printable-weekly-timesheet/page"),
  "printable-workout-log": () => import("@tool/printable-workout-log/page"),
  "printable-yearly-calendar": () =>
    import("@tool/printable-yearly-calendar/page"),
  "printer-test-page-generator": () =>
    import("@tool/printer-test-page-generator/page"),
  "probability-distribution-calculator": () =>
    import("@tool/probability-distribution-calculator/page"),
  "projectile-motion-calculator": () =>
    import("@tool/projectile-motion-calculator/page"),
  "projector-throw-distance-calculator": () =>
    import("@tool/projector-throw-distance-calculator/page"),
  "prorated-rent-calculator": () =>
    import("@tool/prorated-rent-calculator/page"),
  "prorated-salary-calculator": () =>
    import("@tool/prorated-salary-calculator/page"),
  "protect-pdf": () => import("@tool/protect-pdf/page"),
  "psd-viewer": () => import("@tool/psd-viewer/page"),
  "pst-to-mbox-converter": () => import("@tool/pst-to-mbox-converter/page"),
  "pst-viewer": () => import("@tool/pst-viewer/page"),
  "pto-accrual-calculator": () => import("@tool/pto-accrual-calculator/page"),
  "pto-maximizer": () => import("@tool/pto-maximizer/page"),
  "purchase-order-generator": () =>
    import("@tool/purchase-order-generator/page"),
  "px-rem-em-converter": () => import("@tool/px-rem-em-converter/page"),
  "qif-to-csv-converter": () => import("@tool/qif-to-csv-converter/page"),
  "qq-plot-maker": () => import("@tool/qq-plot-maker/page"),
  "qr-code-generator": () => import("@tool/qr-code-generator/page"),
  "qr-code-reader": () => import("@tool/qr-code-reader/page"),
  "quadratic-equation-solver": () =>
    import("@tool/quadratic-equation-solver/page"),
  "query-string-to-json": () => import("@tool/query-string-to-json/page"),
  "quilt-backing-calculator": () =>
    import("@tool/quilt-backing-calculator/page"),
  "quilt-binding-calculator": () =>
    import("@tool/quilt-binding-calculator/page"),
  "quilt-border-calculator": () => import("@tool/quilt-border-calculator/page"),
  "quilt-layout-designer": () => import("@tool/quilt-layout-designer/page"),
  "quilt-sashing-calculator": () =>
    import("@tool/quilt-sashing-calculator/page"),
  "quote-image-maker": () => import("@tool/quote-image-maker/page"),
  "race-time-predictor": () => import("@tool/race-time-predictor/page"),
  "radar-chart-maker": () => import("@tool/radar-chart-maker/page"),
  "radio-timecode": () => import("@tool/radio-timecode/page"),
  "raffle-ticket-generator": () => import("@tool/raffle-ticket-generator/page"),
  "raid-calculator": () => import("@tool/raid-calculator/page"),
  "rainwater-collection-calculator": () =>
    import("@tool/rainwater-collection-calculator/page"),
  "ramp-calculator": () => import("@tool/ramp-calculator/page"),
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
  "ratio-calculator": () => import("@tool/ratio-calculator/page"),
  "ray-optics-simulator": () => import("@tool/ray-optics-simulator/page"),
  "rc-rlc-bode-plot": () => import("@tool/rc-rlc-bode-plot/page"),
  "rc-time-constant-calculator": () =>
    import("@tool/rc-time-constant-calculator/page"),
  "reactance-calculator": () => import("@tool/reactance-calculator/page"),
  "reaction-time-test": () => import("@tool/reaction-time-test/page"),
  "readability-checker": () => import("@tool/readability-checker/page"),
  "reading-plan-calculator": () => import("@tool/reading-plan-calculator/page"),
  "reading-speed-test": () => import("@tool/reading-speed-test/page"),
  "rebar-calculator": () => import("@tool/rebar-calculator/page"),
  "recipe-card-maker": () => import("@tool/recipe-card-maker/page"),
  "recipe-cost-calculator": () => import("@tool/recipe-cost-calculator/page"),
  "recipe-scaler": () => import("@tool/recipe-scaler/page"),
  "refinance-calculator": () => import("@tool/refinance-calculator/page"),
  "refresh-rate-test": () => import("@tool/refresh-rate-test/page"),
  "regex-tester-replacer": () => import("@tool/regex-tester-replacer/page"),
  "regular-polygon-calculator": () =>
    import("@tool/regular-polygon-calculator/page"),
  "relative-risk-calculator": () =>
    import("@tool/relative-risk-calculator/page"),
  "remaining-filament-calculator": () =>
    import("@tool/remaining-filament-calculator/page"),
  "remove-accents": () => import("@tool/remove-accents/page"),
  "remove-emojis": () => import("@tool/remove-emojis/page"),
  "remove-extra-spaces": () => import("@tool/remove-extra-spaces/page"),
  "remove-line-breaks": () => import("@tool/remove-line-breaks/page"),
  "remove-pdf-annotations": () => import("@tool/remove-pdf-annotations/page"),
  "remove-pdf-owner-password": () =>
    import("@tool/remove-pdf-owner-password/page"),
  "remove-powerpoint-notes": () => import("@tool/remove-powerpoint-notes/page"),
  "rename-photos-by-date": () => import("@tool/rename-photos-by-date/page"),
  "rent-affordability-calculator": () =>
    import("@tool/rent-affordability-calculator/page"),
  "rent-split-calculator": () => import("@tool/rent-split-calculator/page"),
  "rent-vs-buy-calculator": () => import("@tool/rent-vs-buy-calculator/page"),
  "rental-yield-calculator": () => import("@tool/rental-yield-calculator/page"),
  "reorder-point-calculator": () =>
    import("@tool/reorder-point-calculator/page"),
  "resistor-color-code-calculator": () =>
    import("@tool/resistor-color-code-calculator/page"),
  "resistor-combination-calculator": () =>
    import("@tool/resistor-combination-calculator/page"),
  "resize-pdf-pages": () => import("@tool/resize-pdf-pages/page"),
  "retaining-wall-block-calculator": () =>
    import("@tool/retaining-wall-block-calculator/page"),
  "retirement-calculator": () => import("@tool/retirement-calculator/page"),
  "revenue-retention-calculator": () =>
    import("@tool/revenue-retention-calculator/page"),
  "reverberation-time-calculator": () =>
    import("@tool/reverberation-time-calculator/page"),
  "reverse-ip-lookup": () => import("@tool/reverse-ip-lookup/page"),
  "reverse-text": () => import("@tool/reverse-text/page"),
  "reynolds-number-calculator": () =>
    import("@tool/reynolds-number-calculator/page"),
  "rhythm-dictation": () => import("@tool/rhythm-dictation/page"),
  "rich-text-cleaner": () => import("@tool/rich-text-cleaner/page"),
  "right-triangle-calculator": () =>
    import("@tool/right-triangle-calculator/page"),
  "ring-size-converter": () => import("@tool/ring-size-converter/page"),
  "ripemd128-hash-text-or-file": () =>
    import("@tool/ripemd128-hash-text-or-file/page"),
  "ripemd160-hash-text-or-file": () =>
    import("@tool/ripemd160-hash-text-or-file/page"),
  "ripemd256-hash-text-or-file": () =>
    import("@tool/ripemd256-hash-text-or-file/page"),
  "ripemd320-hash-text-or-file": () =>
    import("@tool/ripemd320-hash-text-or-file/page"),
  "ris-to-csv-converter": () => import("@tool/ris-to-csv-converter/page"),
  "roas-calculator": () => import("@tool/roas-calculator/page"),
  "robots-txt-generator": () => import("@tool/robots-txt-generator/page"),
  "robots-txt-tester": () => import("@tool/robots-txt-tester/page"),
  "rockport-walk-test-calculator": () =>
    import("@tool/rockport-walk-test-calculator/page"),
  "roe-roa-calculator": () => import("@tool/roe-roa-calculator/page"),
  "roi-calculator": () => import("@tool/roi-calculator/page"),
  "roic-calculator": () => import("@tool/roic-calculator/page"),
  "roll-length-calculator": () => import("@tool/roll-length-calculator/page"),
  "roman-numeral-converter": () => import("@tool/roman-numeral-converter/page"),
  "roof-pitch-calculator": () => import("@tool/roof-pitch-calculator/page"),
  "roof-shingle-calculator": () => import("@tool/roof-shingle-calculator/page"),
  "room-layout-planner": () => import("@tool/room-layout-planner/page"),
  "room-lighting-calculator": () =>
    import("@tool/room-lighting-calculator/page"),
  "room-mode-calculator": () => import("@tool/room-mode-calculator/page"),
  "rot-cipher": () => import("@tool/rot-cipher/page"),
  "rotating-shift-schedule-generator": () =>
    import("@tool/rotating-shift-schedule-generator/page"),
  "rounding-calculator": () => import("@tool/rounding-calculator/page"),
  "rowing-pace-calculator": () => import("@tool/rowing-pace-calculator/page"),
  "rpm-to-speed-calculator": () => import("@tool/rpm-to-speed-calculator/page"),
  "rrule-tester": () => import("@tool/rrule-tester/page"),
  "rtf-to-docx-converter": () => import("@tool/rtf-to-docx-converter/page"),
  "rtf-to-pdf-converter": () => import("@tool/rtf-to-pdf-converter/page"),
  "rtf-viewer": () => import("@tool/rtf-viewer/page"),
  "rubiks-cube-algorithm-animator": () =>
    import("@tool/rubiks-cube-algorithm-animator/page"),
  "run-walk-pace-calculator": () =>
    import("@tool/run-walk-pace-calculator/page"),
  "running-pace-calculator": () => import("@tool/running-pace-calculator/page"),
  "s3-file-manager": () => import("@tool/s3-file-manager/page"),
  "safetensors-viewer": () => import("@tool/safetensors-viewer/page"),
  "safety-stock-calculator": () => import("@tool/safety-stock-calculator/page"),
  "sales-commission-calculator": () =>
    import("@tool/sales-commission-calculator/page"),
  "sales-tax-calculator": () => import("@tool/sales-tax-calculator/page"),
  "saml-response-viewer": () => import("@tool/saml-response-viewer/page"),
  "samples-to-ms-converter": () => import("@tool/samples-to-ms-converter/page"),
  "sankey-diagram-maker": () => import("@tool/sankey-diagram-maker/page"),
  "savings-goal-calculator": () => import("@tool/savings-goal-calculator/page"),
  "savings-withdrawal-calculator": () =>
    import("@tool/savings-withdrawal-calculator/page"),
  "sbom-diff": () => import("@tool/sbom-diff/page"),
  "sbom-license-report": () => import("@tool/sbom-license-report/page"),
  "scale-calculator": () => import("@tool/scale-calculator/page"),
  "scatter-plot-maker": () => import("@tool/scatter-plot-maker/page"),
  "schengen-calculator": () => import("@tool/schengen-calculator/page"),
  "scientific-calculator": () => import("@tool/scientific-calculator/page"),
  "scientific-figure-panel-maker": () =>
    import("@tool/scientific-figure-panel-maker/page"),
  "scientific-notation-converter": () =>
    import("@tool/scientific-notation-converter/page"),
  "screen-recorder": () => import("@tool/screen-recorder/page"),
  "screen-size-ppi-calculator": () =>
    import("@tool/screen-size-ppi-calculator/page"),
  "screenshot-beautifier": () => import("@tool/screenshot-beautifier/page"),
  "screenshot-redactor": () => import("@tool/screenshot-redactor/page"),
  "screenshot-stitcher": () => import("@tool/screenshot-stitcher/page"),
  "scrypt-key-derivation": () => import("@tool/scrypt-key-derivation/page"),
  "sealant-calculator": () => import("@tool/sealant-calculator/page"),
  "seamless-texture-maker": () => import("@tool/seamless-texture-maker/page"),
  "secret-santa-generator": () => import("@tool/secret-santa-generator/page"),
  "seed-starting-calculator": () =>
    import("@tool/seed-starting-calculator/page"),
  "sequence-calculator": () => import("@tool/sequence-calculator/page"),
  "serial-terminal": () => import("@tool/serial-terminal/page"),
  "series-parallel-capacitor-calculator": () =>
    import("@tool/series-parallel-capacitor-calculator/page"),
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
  "sharpe-ratio-calculator": () => import("@tool/sharpe-ratio-calculator/page"),
  "sheet-music-editor": () => import("@tool/sheet-music-editor/page"),
  "shopify-product-csv-validator": () =>
    import("@tool/shopify-product-csv-validator/page"),
  "shot-list-editor": () => import("@tool/shot-list-editor/page"),
  "shutter-angle-calculator": () =>
    import("@tool/shutter-angle-calculator/page"),
  "siding-calculator": () => import("@tool/siding-calculator/page"),
  "sign-in-sheet-generator": () => import("@tool/sign-in-sheet-generator/page"),
  "sign-pdf": () => import("@tool/sign-pdf/page"),
  "significant-figures-calculator": () =>
    import("@tool/significant-figures-calculator/page"),
  "similar-photo-finder": () => import("@tool/similar-photo-finder/page"),
  "simple-interest-calculator": () =>
    import("@tool/simple-interest-calculator/page"),
  "simple-pendulum-calculator": () =>
    import("@tool/simple-pendulum-calculator/page"),
  "siphash-128-2-4-hash-text-or-file": () =>
    import("@tool/siphash-128-2-4-hash-text-or-file/page"),
  "siphash-2-4-hash-text-or-file": () =>
    import("@tool/siphash-2-4-hash-text-or-file/page"),
  "sitemap-compare": () => import("@tool/sitemap-compare/page"),
  "sitemap-xml-generator": () => import("@tool/sitemap-xml-generator/page"),
  "sla-uptime-calculator": () => import("@tool/sla-uptime-calculator/page"),
  "slack-export-to-csv": () => import("@tool/slack-export-to-csv/page"),
  "sleep-calculator": () => import("@tool/sleep-calculator/page"),
  "slope-calculator": () => import("@tool/slope-calculator/page"),
  "slug-generator": () => import("@tool/slug-generator/page"),
  "sm3-hash-text-or-file": () => import("@tool/sm3-hash-text-or-file/page"),
  "smd-resistor-code-calculator": () =>
    import("@tool/smd-resistor-code-calculator/page"),
  "sms-backup-to-csv-converter": () =>
    import("@tool/sms-backup-to-csv-converter/page"),
  "sms-character-counter": () => import("@tool/sms-character-counter/page"),
  "snells-law-calculator": () => import("@tool/snells-law-calculator/page"),
  "sod-calculator": () => import("@tool/sod-calculator/page"),
  "soil-calculator": () => import("@tool/soil-calculator/page"),
  "solar-panel-calculator": () => import("@tool/solar-panel-calculator/page"),
  "solution-concentration-calculator": () =>
    import("@tool/solution-concentration-calculator/page"),
  "sourdough-starter-calculator": () =>
    import("@tool/sourdough-starter-calculator/page"),
  "spaced-repetition-schedule-generator": () =>
    import("@tool/spaced-repetition-schedule-generator/page"),
  "speaker-crossover-calculator": () =>
    import("@tool/speaker-crossover-calculator/page"),
  "speaker-l-pad-calculator": () =>
    import("@tool/speaker-l-pad-calculator/page"),
  "speaker-spl-calculator": () => import("@tool/speaker-spl-calculator/page"),
  "specific-heat-calculator": () =>
    import("@tool/specific-heat-calculator/page"),
  "speed-distance-time-calculator": () =>
    import("@tool/speed-distance-time-calculator/page"),
  "speed-of-sound-calculator": () =>
    import("@tool/speed-of-sound-calculator/page"),
  "spelling-worksheet-generator": () =>
    import("@tool/spelling-worksheet-generator/page"),
  "spf-record-validator": () => import("@tool/spf-record-validator/page"),
  "split-excel-by-column": () => import("@tool/split-excel-by-column/page"),
  "split-pdf-pages-in-half": () => import("@tool/split-pdf-pages-in-half/page"),
  "spoke-length-calculator": () => import("@tool/spoke-length-calculator/page"),
  "spotify-history-to-csv": () => import("@tool/spotify-history-to-csv/page"),
  "spotify-listening-stats": () => import("@tool/spotify-listening-stats/page"),
  "spotify-playlist-to-csv": () => import("@tool/spotify-playlist-to-csv/page"),
  "spreadsheet-data-export": () => import("@tool/spreadsheet-data-export/page"),
  "spring-mass-calculator": () => import("@tool/spring-mass-calculator/page"),
  "sprinkler-run-time-calculator": () =>
    import("@tool/sprinkler-run-time-calculator/page"),
  "sprite-sheet-tool": () => import("@tool/sprite-sheet-tool/page"),
  "spur-gear-calculator": () => import("@tool/spur-gear-calculator/page"),
  "sql-formatter-and-linter": () =>
    import("@tool/sql-formatter-and-linter/page"),
  "sql-in-clause-generator": () => import("@tool/sql-in-clause-generator/page"),
  "sql-insert-to-csv-converter": () =>
    import("@tool/sql-insert-to-csv-converter/page"),
  "sqlite-to-sql": () => import("@tool/sqlite-to-sql/page"),
  "sqlite-viewer": () => import("@tool/sqlite-viewer/page"),
  "sri-hash-generator": () => import("@tool/sri-hash-generator/page"),
  "ssh-key-generator": () => import("@tool/ssh-key-generator/page"),
  "ssh-public-key-fingerprint": () =>
    import("@tool/ssh-public-key-fingerprint/page"),
  "stableford-calculator": () => import("@tool/stableford-calculator/page"),
  "staff-paper-generator": () => import("@tool/staff-paper-generator/page"),
  "stair-calculator": () => import("@tool/stair-calculator/page"),
  "standard-deviation-percentile-calculator": () =>
    import("@tool/standard-deviation-percentile-calculator/page"),
  "stem-and-leaf-plot-maker": () =>
    import("@tool/stem-and-leaf-plot-maker/page"),
  "step-to-glb-converter": () => import("@tool/step-to-glb-converter/page"),
  "step-to-obj-converter": () => import("@tool/step-to-obj-converter/page"),
  "step-to-stl-converter": () => import("@tool/step-to-stl-converter/page"),
  "step-viewer": () => import("@tool/step-viewer/page"),
  "steps-per-mm-calculator": () => import("@tool/steps-per-mm-calculator/page"),
  "steps-to-distance-calculator": () =>
    import("@tool/steps-to-distance-calculator/page"),
  "stereo-channel-splitter": () => import("@tool/stereo-channel-splitter/page"),
  "stereo-to-mono": () => import("@tool/stereo-to-mono/page"),
  "stl-cut-and-scale": () => import("@tool/stl-cut-and-scale/page"),
  "stl-mesh-repair": () => import("@tool/stl-mesh-repair/page"),
  "stl-obj-to-glb-converter": () =>
    import("@tool/stl-obj-to-glb-converter/page"),
  "stl-to-3mf-converter": () => import("@tool/stl-to-3mf-converter/page"),
  "stl-to-obj-converter": () => import("@tool/stl-to-obj-converter/page"),
  "stl-viewer": () => import("@tool/stl-viewer/page"),
  "stock-position-size-calculator": () =>
    import("@tool/stock-position-size-calculator/page"),
  "stock-profit-calculator": () => import("@tool/stock-profit-calculator/page"),
  "stock-vesting-calculator": () =>
    import("@tool/stock-vesting-calculator/page"),
  "stopping-distance-calculator": () =>
    import("@tool/stopping-distance-calculator/page"),
  stopwatch: () => import("@tool/stopwatch/page"),
  "storyboard-editor": () => import("@tool/storyboard-editor/page"),
  "strava-activity-stats": () => import("@tool/strava-activity-stats/page"),
  "stripe-payout-reconciliation": () =>
    import("@tool/stripe-payout-reconciliation/page"),
  "subscription-cost-calculator": () =>
    import("@tool/subscription-cost-calculator/page"),
  "subtitle-checker": () => import("@tool/subtitle-checker/page"),
  "subtitle-converter": () => import("@tool/subtitle-converter/page"),
  "subtitle-drift-fixer": () => import("@tool/subtitle-drift-fixer/page"),
  "subtitle-trimmer": () => import("@tool/subtitle-trimmer/page"),
  "subwoofer-port-length-calculator": () =>
    import("@tool/subwoofer-port-length-calculator/page"),
  "subwoofer-wiring-calculator": () =>
    import("@tool/subwoofer-wiring-calculator/page"),
  "sudoku-generator": () => import("@tool/sudoku-generator/page"),
  "sudoku-solver": () => import("@tool/sudoku-solver/page"),
  "sunrise-sunset-calculator": () =>
    import("@tool/sunrise-sunset-calculator/page"),
  "sup-to-srt-converter": () => import("@tool/sup-to-srt-converter/page"),
  "surface-area-calculator": () => import("@tool/surface-area-calculator/page"),
  "survey-sample-size-calculator": () =>
    import("@tool/survey-sample-size-calculator/page"),
  "svg-optimizer": () => import("@tool/svg-optimizer/page"),
  "svg-path-length-calculator": () =>
    import("@tool/svg-path-length-calculator/page"),
  "svg-sprite-generator": () => import("@tool/svg-sprite-generator/page"),
  "svg-to-css-converter": () => import("@tool/svg-to-css-converter/page"),
  "svg-to-dxf-converter": () => import("@tool/svg-to-dxf-converter/page"),
  "svg-to-image-converter": () => import("@tool/svg-to-image-converter/page"),
  "svg-to-pdf-converter": () => import("@tool/svg-to-pdf-converter/page"),
  "svg-to-react-converter": () => import("@tool/svg-to-react-converter/page"),
  "svg-viewer": () => import("@tool/svg-viewer/page"),
  "sweat-rate-calculator": () => import("@tool/sweat-rate-calculator/page"),
  "swim-pace-calculator": () => import("@tool/swim-pace-calculator/page"),
  "symbol-picker": () => import("@tool/symbol-picker/page"),
  "syntax-tree-generator": () => import("@tool/syntax-tree-generator/page"),
  "table-tennis-scoreboard": () => import("@tool/table-tennis-scoreboard/page"),
  "tablecloth-size-calculator": () =>
    import("@tool/tablecloth-size-calculator/page"),
  "tabs-to-spaces-converter": () =>
    import("@tool/tabs-to-spaces-converter/page"),
  "takt-time-calculator": () => import("@tool/takt-time-calculator/page"),
  "tally-counter": () => import("@tool/tally-counter/page"),
  "tank-volume-calculator": () => import("@tool/tank-volume-calculator/page"),
  "tap-drill-size-calculator": () =>
    import("@tool/tap-drill-size-calculator/page"),
  "tcx-to-csv-converter": () => import("@tool/tcx-to-csv-converter/page"),
  "tcx-viewer": () => import("@tool/tcx-viewer/page"),
  "telegram-chat-to-csv-converter": () =>
    import("@tool/telegram-chat-to-csv-converter/page"),
  "telescope-magnification-calculator": () =>
    import("@tool/telescope-magnification-calculator/page"),
  "telling-time-worksheet-generator": () =>
    import("@tool/telling-time-worksheet-generator/page"),
  "ten-frame-generator": () => import("@tool/ten-frame-generator/page"),
  "tennis-scoreboard": () => import("@tool/tennis-scoreboard/page"),
  "ternary-plot-maker": () => import("@tool/ternary-plot-maker/page"),
  "test-email-address-generator": () =>
    import("@tool/test-email-address-generator/page"),
  "test-grade-calculator": () => import("@tool/test-grade-calculator/page"),
  "text-diff": () => import("@tool/text-diff/page"),
  "text-encoding-converter": () => import("@tool/text-encoding-converter/page"),
  "text-line-filter": () => import("@tool/text-line-filter/page"),
  "text-line-sorter": () => import("@tool/text-line-sorter/page"),
  "text-log-viewer": () => import("@tool/text-log-viewer/page"),
  "text-redactor": () => import("@tool/text-redactor/page"),
  "text-repeater": () => import("@tool/text-repeater/page"),
  "text-splitter": () => import("@tool/text-splitter/page"),
  "text-statistics": () => import("@tool/text-statistics/page"),
  "text-to-binary-converter": () =>
    import("@tool/text-to-binary-converter/page"),
  "text-to-pdf-converter": () => import("@tool/text-to-pdf-converter/page"),
  "text-wrapper": () => import("@tool/text-wrapper/page"),
  "textgrid-editor": () => import("@tool/textgrid-editor/page"),
  "thin-lens-equation-calculator": () =>
    import("@tool/thin-lens-equation-calculator/page"),
  "tiff-merger-splitter": () => import("@tool/tiff-merger-splitter/page"),
  "tiktok-watch-history-stats": () =>
    import("@tool/tiktok-watch-history-stats/page"),
  "tile-layout-planner": () => import("@tool/tile-layout-planner/page"),
  "time-adder": () => import("@tool/time-adder/page"),
  "time-diff-calculator": () => import("@tool/time-diff-calculator/page"),
  "time-lapse-calculator": () => import("@tool/time-lapse-calculator/page"),
  "time-to-decimal-converter": () =>
    import("@tool/time-to-decimal-converter/page"),
  "time-to-save-calculator": () => import("@tool/time-to-save-calculator/page"),
  "time-weighted-return-calculator": () =>
    import("@tool/time-weighted-return-calculator/page"),
  "time-zone-converter": () => import("@tool/time-zone-converter/page"),
  "timecode-calculator": () => import("@tool/timecode-calculator/page"),
  timer: () => import("@tool/timer/page"),
  "timing-diagram-editor": () => import("@tool/timing-diagram-editor/page"),
  "tip-calculator": () => import("@tool/tip-calculator/page"),
  "tip-pool-calculator": () => import("@tool/tip-pool-calculator/page"),
  "tire-size-calculator": () => import("@tool/tire-size-calculator/page"),
  tldr: () => import("@tool/tldr/page"),
  "toml-to-json-converter": () => import("@tool/toml-to-json-converter/page"),
  "toml-to-yaml-converter": () => import("@tool/toml-to-yaml-converter/page"),
  "topojson-geojson-converter": () =>
    import("@tool/topojson-geojson-converter/page"),
  "torque-calculator": () => import("@tool/torque-calculator/page"),
  "torque-wrench-extension-calculator": () =>
    import("@tool/torque-wrench-extension-calculator/page"),
  "torrent-downloader": () => import("@tool/torrent-downloader/page"),
  "torrent-file-viewer": () => import("@tool/torrent-file-viewer/page"),
  "touchstone-viewer": () => import("@tool/touchstone-viewer/page"),
  "tournament-bracket-scheduler": () =>
    import("@tool/tournament-bracket-scheduler/page"),
  "transformer-turns-ratio-calculator": () =>
    import("@tool/transformer-turns-ratio-calculator/page"),
  "transparent-image-trimmer": () =>
    import("@tool/transparent-image-trimmer/page"),
  "travel-budget-calculator": () =>
    import("@tool/travel-budget-calculator/page"),
  "travel-packing-list": () => import("@tool/travel-packing-list/page"),
  "treadmill-elevation-gain-calculator": () =>
    import("@tool/treadmill-elevation-gain-calculator/page"),
  "treemap-maker": () => import("@tool/treemap-maker/page"),
  "trello-json-to-csv": () => import("@tool/trello-json-to-csv/page"),
  "triangle-calculator": () => import("@tool/triangle-calculator/page"),
  "triathlon-time-calculator": () =>
    import("@tool/triathlon-time-calculator/page"),
  "truth-table-generator": () => import("@tool/truth-table-generator/page"),
  "tuck-end-box-dieline-generator": () =>
    import("@tool/tuck-end-box-dieline-generator/page"),
  "tv-size-distance-calculator": () =>
    import("@tool/tv-size-distance-calculator/page"),
  "twitter-archive-to-csv": () => import("@tool/twitter-archive-to-csv/page"),
  "two-sample-t-test-calculator": () =>
    import("@tool/two-sample-t-test-calculator/page"),
  "txt-to-docx-converter": () => import("@tool/txt-to-docx-converter/page"),
  "txt-to-epub-converter": () => import("@tool/txt-to-epub-converter/page"),
  "txt-to-yaml-converter": () => import("@tool/txt-to-yaml-converter/page"),
  "type-scale-calculator": () => import("@tool/type-scale-calculator/page"),
  "typing-speed-test": () => import("@tool/typing-speed-test/page"),
  "typst-to-pdf-converter": () => import("@tool/typst-to-pdf-converter/page"),
  "typst-viewer": () => import("@tool/typst-viewer/page"),
  "ulid-generator": () => import("@tool/ulid-generator/page"),
  "unhide-excel-sheets": () => import("@tool/unhide-excel-sheets/page"),
  "unicode-escape-unescape": () => import("@tool/unicode-escape-unescape/page"),
  "unicode-invisible-character-checker": () =>
    import("@tool/unicode-invisible-character-checker/page"),
  "unicode-normalizer": () => import("@tool/unicode-normalizer/page"),
  "unicode-punycode-converter": () =>
    import("@tool/unicode-punycode-converter/page"),
  "unit-circle": () => import("@tool/unit-circle/page"),
  "unit-converter": () => import("@tool/unit-converter/page"),
  "unit-price-calculator": () => import("@tool/unit-price-calculator/page"),
  "unix-timestamp-converter": () =>
    import("@tool/unix-timestamp-converter/page"),
  "unpivot-csv": () => import("@tool/unpivot-csv/page"),
  "url-component-encoder-decoder": () =>
    import("@tool/url-component-encoder-decoder/page"),
  "url-extractor": () => import("@tool/url-extractor/page"),
  "url-parser-builder": () => import("@tool/url-parser-builder/page"),
  "url-tracking-cleaner": () => import("@tool/url-tracking-cleaner/page"),
  "usb-device-inspector": () => import("@tool/usb-device-inspector/page"),
  "usdz-viewer": () => import("@tool/usdz-viewer/page"),
  "user-agent-parser": () => import("@tool/user-agent-parser/page"),
  "username-generator": () => import("@tool/username-generator/page"),
  "utility-bill-splitter": () => import("@tool/utility-bill-splitter/page"),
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
  "vcf-birthdays-to-ics": () => import("@tool/vcf-birthdays-to-ics/page"),
  "vcf-duplicate-contact-finder": () =>
    import("@tool/vcf-duplicate-contact-finder/page"),
  "vcf-merger": () => import("@tool/vcf-merger/page"),
  "vcf-splitter": () => import("@tool/vcf-splitter/page"),
  "vector-calculator": () => import("@tool/vector-calculator/page"),
  "venn-diagram-maker": () => import("@tool/venn-diagram-maker/page"),
  "verify-pdf-signatures": () => import("@tool/verify-pdf-signatures/page"),
  "vertical-jump-calculator": () =>
    import("@tool/vertical-jump-calculator/page"),
  "video-audio-editor": () => import("@tool/video-audio-editor/page"),
  "video-audio-extractor": () => import("@tool/video-audio-extractor/page"),
  "video-bitrate-calculator": () =>
    import("@tool/video-bitrate-calculator/page"),
  "video-compressor": () => import("@tool/video-compressor/page"),
  "video-contact-sheet": () => import("@tool/video-contact-sheet/page"),
  "video-cropper": () => import("@tool/video-cropper/page"),
  "video-frame-extractor": () => import("@tool/video-frame-extractor/page"),
  "video-merger": () => import("@tool/video-merger/page"),
  "video-metadata-cleaner": () => import("@tool/video-metadata-cleaner/page"),
  "video-pixelation": () => import("@tool/video-pixelation/page"),
  "video-reverser": () => import("@tool/video-reverser/page"),
  "video-speed-changer": () => import("@tool/video-speed-changer/page"),
  "video-subtitle-generator": () =>
    import("@tool/video-subtitle-generator/page"),
  "video-to-gif": () => import("@tool/video-to-gif/page"),
  "video-to-webp": () => import("@tool/video-to-webp/page"),
  "video-trimmer": () => import("@tool/video-trimmer/page"),
  "video-watermark": () => import("@tool/video-watermark/page"),
  "video-waveform-vectorscope": () =>
    import("@tool/video-waveform-vectorscope/page"),
  "vin-validator": () => import("@tool/vin-validator/page"),
  "violin-plot-maker": () => import("@tool/violin-plot-maker/page"),
  "vlsm-calculator": () => import("@tool/vlsm-calculator/page"),
  "volleyball-rotation-diagram": () =>
    import("@tool/volleyball-rotation-diagram/page"),
  "volleyball-scoreboard": () => import("@tool/volleyball-scoreboard/page"),
  "voltage-divider-calculator": () =>
    import("@tool/voltage-divider-calculator/page"),
  "volume-calculator": () => import("@tool/volume-calculator/page"),
  "vpd-calculator": () => import("@tool/vpd-calculator/page"),
  "vswr-calculator": () => import("@tool/vswr-calculator/page"),
  "wacc-calculator": () => import("@tool/wacc-calculator/page"),
  "waist-to-height-ratio-calculator": () =>
    import("@tool/waist-to-height-ratio-calculator/page"),
  "wall-paneling-calculator": () =>
    import("@tool/wall-paneling-calculator/page"),
  "wall-stud-calculator": () => import("@tool/wall-stud-calculator/page"),
  "wall-u-value-calculator": () => import("@tool/wall-u-value-calculator/page"),
  "wallpaper-calculator": () => import("@tool/wallpaper-calculator/page"),
  "warc-viewer": () => import("@tool/warc-viewer/page"),
  "water-boiling-point-calculator": () =>
    import("@tool/water-boiling-point-calculator/page"),
  "water-hardness-converter": () =>
    import("@tool/water-hardness-converter/page"),
  "water-heating-time-calculator": () =>
    import("@tool/water-heating-time-calculator/page"),
  "water-leak-calculator": () => import("@tool/water-leak-calculator/page"),
  "waterfall-chart-maker": () => import("@tool/waterfall-chart-maker/page"),
  "watts-per-kg-calculator": () => import("@tool/watts-per-kg-calculator/page"),
  "watts-to-amps-calculator": () =>
    import("@tool/watts-to-amps-calculator/page"),
  "wavelength-calculator": () => import("@tool/wavelength-calculator/page"),
  "webarchive-to-html-converter": () =>
    import("@tool/webarchive-to-html-converter/page"),
  "webcam-test": () => import("@tool/webcam-test/page"),
  "webm-to-mp4-converter": () => import("@tool/webm-to-mp4-converter/page"),
  "wedding-seating-chart-maker": () =>
    import("@tool/wedding-seating-chart-maker/page"),
  "weekly-meal-planner": () => import("@tool/weekly-meal-planner/page"),
  "weighted-average-calculator": () =>
    import("@tool/weighted-average-calculator/page"),
  "welding-heat-input-calculator": () =>
    import("@tool/welding-heat-input-calculator/page"),
  "wet-bulb-calculator": () => import("@tool/wet-bulb-calculator/page"),
  "wgs84-gcj02-converter": () => import("@tool/wgs84-gcj02-converter/page"),
  "whatsapp-chat-analyzer": () => import("@tool/whatsapp-chat-analyzer/page"),
  "whatsapp-chat-to-csv-converter": () =>
    import("@tool/whatsapp-chat-to-csv-converter/page"),
  "whatsapp-chat-viewer": () => import("@tool/whatsapp-chat-viewer/page"),
  "whatsapp-link-generator": () => import("@tool/whatsapp-link-generator/page"),
  "wheel-offset-calculator": () => import("@tool/wheel-offset-calculator/page"),
  "whirlpool-hash-text-or-file": () =>
    import("@tool/whirlpool-hash-text-or-file/page"),
  "white-balance": () => import("@tool/white-balance/page"),
  "white-noise-generator": () => import("@tool/white-noise-generator/page"),
  "wilcoxon-signed-rank-test-calculator": () =>
    import("@tool/wilcoxon-signed-rank-test-calculator/page"),
  "wind-chill-calculator": () => import("@tool/wind-chill-calculator/page"),
  "wind-rose-generator": () => import("@tool/wind-rose-generator/page"),
  "wkt-geojson-converter": () => import("@tool/wkt-geojson-converter/page"),
  "word-cloud-generator": () => import("@tool/word-cloud-generator/page"),
  "word-comment-extractor": () => import("@tool/word-comment-extractor/page"),
  "word-document-cleaner": () => import("@tool/word-document-cleaner/page"),
  "word-hyperlink-extractor": () =>
    import("@tool/word-hyperlink-extractor/page"),
  "word-scramble-maker": () => import("@tool/word-scramble-maker/page"),
  "word-search-maker": () => import("@tool/word-search-maker/page"),
  "word-template-filler": () => import("@tool/word-template-filler/page"),
  "word-tracked-changes-extractor": () =>
    import("@tool/word-tracked-changes-extractor/page"),
  "wordpress-to-markdown": () => import("@tool/wordpress-to-markdown/page"),
  "work-and-power-calculator": () =>
    import("@tool/work-and-power-calculator/page"),
  "work-hours-calculator": () => import("@tool/work-hours-calculator/page"),
  "world-clock": () => import("@tool/world-clock/page"),
  "wps-to-pdf-converter": () => import("@tool/wps-to-pdf-converter/page"),
  "wps-viewer": () => import("@tool/wps-viewer/page"),
  "x509-certificate-chain-analyzer": () =>
    import("@tool/x509-certificate-chain-analyzer/page"),
  "xiangqi-board-editor": () => import("@tool/xiangqi-board-editor/page"),
  "xirr-calculator": () => import("@tool/xirr-calculator/page"),
  "xliff-po-translation-checker": () =>
    import("@tool/xliff-po-translation-checker/page"),
  "xls-to-xlsx-converter": () => import("@tool/xls-to-xlsx-converter/page"),
  "xlsx-compressor": () => import("@tool/xlsx-compressor/page"),
  "xlsx-to-ods-converter": () => import("@tool/xlsx-to-ods-converter/page"),
  "xlsx-viewer": () => import("@tool/xlsx-viewer/page"),
  "xml-schema-validator": () => import("@tool/xml-schema-validator/page"),
  "xml-to-csv-converter": () => import("@tool/xml-to-csv-converter/page"),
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
  "xyz-tile-calculator": () => import("@tool/xyz-tile-calculator/page"),
  "yaml-to-json-converter": () => import("@tool/yaml-to-json-converter/page"),
  "yaml-to-toml-converter": () => import("@tool/yaml-to-toml-converter/page"),
  "yarn-calculator": () => import("@tool/yarn-calculator/page"),
  "yeast-converter": () => import("@tool/yeast-converter/page"),
  "youtube-chapter-checker": () => import("@tool/youtube-chapter-checker/page"),
  "youtube-subscriptions-to-opml": () =>
    import("@tool/youtube-subscriptions-to-opml/page"),
  "youtube-watch-history-stats": () =>
    import("@tool/youtube-watch-history-stats/page"),
  "youtube-watch-history-to-csv": () =>
    import("@tool/youtube-watch-history-to-csv/page"),
  "z-score-calculator": () => import("@tool/z-score-calculator/page"),
  "zip-creator": () => import("@tool/zip-creator/page"),
  "zip-file-recovery": () => import("@tool/zip-file-recovery/page"),
  "zpl-viewer": () => import("@tool/zpl-viewer/page"),
}
