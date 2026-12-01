import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["step-viewer", "mesh-inspector"],
  category: "3d-cad",
  icon: "box",
  tags: ["iges", "igs", "cad", "3d", "surfaces", "measure", "viewer"],
})
