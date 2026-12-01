import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["svg", "pdf", "vector", "convert", "print", "a4", "letter"],
  relatedGroups: ["svg-processing"],
  relatedTools: ["svg-viewer", "svg-to-image-converter"],
})
