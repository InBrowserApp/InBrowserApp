import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["developer"],
  icon: "workflow",
  tags: [
    "bpmn",
    "process diagram",
    "workflow",
    "modeler",
    "xml",
    "editor",
    "svg",
  ],
  relatedGroups: ["bpmn"],
  relatedTools: ["bpmn-viewer", "bpmn-to-pdf-converter"],
})
