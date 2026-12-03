## What the PNG Optimizer Does

The PNG Optimizer compresses PNG images with lossless Oxipng optimization. It rewrites the PNG structure, compression settings, palette data, and alpha information where possible without changing the visible pixels.

## When to Use It

Use it before publishing screenshots, UI assets, diagrams, icons, or transparent graphics where PNG is the right output format. It is useful when you need a smaller file but cannot accept quality loss, color shifts, or conversion to a different image format.

## How to compress PNG files in bulk

Choose or drop one or more PNGs and select **Optimize PNG**. The same compression level and options apply to every image. The results show the original size, the output size, and any savings for each file. Use the individual downloads or select **Download PNGs as ZIP** to collect the finished images together. If a file fails, its row shows the reason and the rest of the batch can continue.

## Options That Matter

The compression level controls how much work Oxipng performs. Lower levels return faster, while higher levels try more combinations and can take longer on large images. PNG interlacing can help older viewers show a coarse preview while loading, but it can also increase size. Alpha optimization is usually worth keeping on because it only applies lossless transparent-pixel improvements.

## Privacy and File Handling

PNG files and ZIP archives are generated locally in your browser. The optimizer downloads its processing engine. Your images stay on your device.

## Practical Notes

Some PNGs are already tightly compressed. If an optimization would make an image larger, the tool keeps the original bytes and reports **Original kept**. For example, a 1.2 MB screenshot that shrinks to 800 KB is saved as an optimized PNG, while a 12 KB icon that would grow is included in the ZIP unchanged. When the original is kept, settings such as interlacing remain as they were in that source file.
