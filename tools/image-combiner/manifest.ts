import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layout-grid",
  tags: ["image", "combine", "merge", "join", "stitch", "photo", "collage"],
  relatedGroups: ["image-composition"],
  relatedTools: ["image-cropper", "image-resizer"],
})
