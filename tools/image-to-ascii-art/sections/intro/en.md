## Turn an image into ASCII art

Choose a still PNG, JPEG or WebP file, or try the example. Adjust the width to suit the place you will paste the text. Start with 80 characters for a terminal or try 120 for a more detailed picture. Copy the result or download a plain text file.

A strong silhouette against a simple background usually works better than a busy scene. Use the [Image Cropper](/tools/image-cropper/) to remove distractions or focus on a face.

## How the picture becomes text

Each character represents the brightness of a small region. On a light background, dark areas use dense characters such as `@` and `#`. Light areas use dots or spaces. Invert the mapping for light text on a dark background. Transparent areas blend into the chosen background.

Most monospaced characters are taller than they are wide. The converter treats each cell as twice as tall as it is wide. A square image at 80 characters across therefore produces 40 rows. Output is limited to 320 rows.

## Keep the picture aligned

Use a monospaced font and preserve spaces and line breaks. For a Markdown README, paste the art inside a fenced code block. If the lines wrap, reduce the width. The TXT file contains characters only, so it uses the colors and font of your editor.

To make large letters from a phrase, try the [ASCII Art Generator](/tools/ascii-art-generator/). To extract written words from a picture, use [Image to Text (OCR)](/tools/image-to-text-converter/).
