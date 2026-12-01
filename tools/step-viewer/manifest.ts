import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["step-to-stl-converter", "step-to-glb-converter"],
  category: "3d-cad",
  icon: "box",
  tags: ["step", "stp", "cad", "3d", "model", "assembly", "measure", "viewer"],
})
