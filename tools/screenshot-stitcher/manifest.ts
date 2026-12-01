import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "merge",
  tags: ["screenshot", "stitch", "overlap", "scroll", "merge", "png"],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-combiner", "image-cropper", "image-resizer"],
})
