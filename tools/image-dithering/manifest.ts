import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "grid-3x3",
  relatedGroups: ["image-color-analysis"],
  tags: [
    "image dithering",
    "dither image",
    "Floyd-Steinberg",
    "black and white",
    "monochrome",
    "error diffusion",
    "e-paper",
    "thermal printer",
    "1-bit art",
  ],
  relatedTools: [
    "image-resizer",
    "image-to-bmp-converter",
    "image-brightness-contrast",
    "invert-image-colors",
  ],
})
