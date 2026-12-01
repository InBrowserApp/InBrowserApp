import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["svg", "svgz", "vector", "image", "diagram", "viewer"],
  relatedGroups: ["svg-processing"],
  relatedTools: ["svg-optimizer", "svg-to-image-converter"],
})
