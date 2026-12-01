import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "svg", "converter", "png", "jpeg", "webp"],
  relatedGroups: ["svg-processing"],
  relatedTools: ["svg-viewer", "svg-optimizer"],
})
