import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "palette",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-vectorizer",
    "image-dithering",
    "image-palette-extractor",
    "image-brightness-contrast",
  ],
  tags: [
    "posterize image",
    "posterise photo",
    "posterization",
    "reduce colors",
    "color levels",
    "poster effect",
    "color quantization",
  ],
})
