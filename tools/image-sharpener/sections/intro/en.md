## How to sharpen an image

Choose a still PNG, JPEG or WebP. Start at 100% and compare the original and sharpened views. Select **Actual size** to inspect fine lettering, hair or texture. Scroll to check different parts of a large photo. The fitted preview can hide small changes.

For a slightly soft scan, try 50% first. Raise the amount until the strokes look distinct. If pale outlines appear beside dark letters, reduce it. Each adjustment starts from the original pixels. The download always uses the selected amount, even while you are comparing the original.

## What does an unsharp mask do?

An unsharp mask subtracts a softened copy from the original, then adds a fraction of that difference back to each color channel. Here the softened copy uses a weighted 3 × 3 neighborhood. At 100%, a channel value of 120 with a local average of 110 becomes 130. At 50% it becomes 125. Flat areas stay unchanged.

Sharpening increases local contrast. It can also amplify noise and JPEG artifacts. It cannot recover detail lost to severe motion blur or missed focus. To adjust the overall lightness or contrast, try [brightness and contrast](/tools/image-brightness-contrast/).

## What gets saved?

The PNG keeps the decoded dimensions and transparency. Transparent neighbors contribute less to the local average, so hidden colors do not bleed into edges. The browser creates a new file without copying the source metadata. The limit is 12 megapixels and 8192 pixels per side. For a smaller output, [resize the image](/tools/image-resizer/) before sharpening it.
