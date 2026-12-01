import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "svg", "optimizer", "compression", "svgo"],
  relatedGroups: ["svg-processing"],
  relatedTools: ["svg-viewer", "svg-to-image-converter"],
})
