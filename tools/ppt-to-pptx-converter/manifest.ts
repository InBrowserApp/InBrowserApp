import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "monitor",
  tags: ["powerpoint", "ppt", "pptx", "legacy", "presentation", "converter"],
  relatedGroups: ["ppt-presentation", "pptx-presentation"],
  relatedTools: ["ppt-viewer", "pptx-viewer", "ppt-to-pdf-converter"],
})
