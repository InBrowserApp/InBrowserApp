import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "file-image",
  relatedGroups: ["still-image-conversion"],
  relatedTools: [
    "image-resizer",
    "image-to-png-converter",
    "image-to-tiff-converter",
  ],
  tags: [
    "BMP converter",
    "Windows bitmap",
    "PNG to BMP",
    "JPG to BMP",
    "WebP to BMP",
    "monochrome",
    "1-bit BMP",
    "8-bit grayscale",
    "24-bit RGB",
  ],
})
