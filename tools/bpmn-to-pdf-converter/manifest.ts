import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["bpmn", "pdf", "vector", "process", "workflow", "xml", "svg", "print"],
  relatedGroups: ["bpmn"],
  relatedTools: ["bpmn-viewer"],
})
