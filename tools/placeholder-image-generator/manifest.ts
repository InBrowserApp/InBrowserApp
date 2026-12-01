import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "placeholder",
    "image",
    "generator",
    "gradient",
    "png",
    "jpeg",
    "svg",
    "webp",
  ],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-resizer", "color-picker"],
})
