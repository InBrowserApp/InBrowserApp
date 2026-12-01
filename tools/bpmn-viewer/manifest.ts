import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["developer"],
  icon: "workflow",
  tags: [
    "bpmn",
    "process",
    "workflow",
    "diagram",
    "xml",
    "viewer",
    "pdf",
    "svg",
  ],
  relatedGroups: ["bpmn"],
  relatedTools: ["bpmn-to-pdf-converter"],
})
