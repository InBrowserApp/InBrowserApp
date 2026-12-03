import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layers",
  tags: ["psd", "photoshop", "viewer", "layers", "extract", "png", "zip"],
  relatedGroups: ["image-inspection"],
  relatedTools: ["image-viewer", "image-comparator", "image-to-png-converter"],
})
