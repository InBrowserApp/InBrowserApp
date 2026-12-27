import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "palette",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-palette-extractor",
    "image-brightness-contrast",
    "posterize-image",
    "image-dithering",
  ],
  tags: [
    "duotone image generator",
    "duotone filter",
    "two tone photo",
    "gradient map",
    "duotone effect",
    "recolor photo",
  ],
})
