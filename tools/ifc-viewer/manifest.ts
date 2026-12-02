import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  icon: "building-2",
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["step-viewer", "dwg-viewer"],
  tags: ["ifc", "bim", "building", "architecture", "3d", "model", "viewer"],
})
