import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "crop", "photo", "rotate", "flip", "aspect-ratio"],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-resizer", "image-combiner"],
})
