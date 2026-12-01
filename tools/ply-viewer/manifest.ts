import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["3d-model-viewing"],
  relatedTools: ["mesh-inspector", "mesh-simplifier"],
  category: "3d-cad",
  icon: "box",
  tags: [
    "ply",
    "point cloud",
    "3d scan",
    "polygon mesh",
    "stanford ply",
    "ascii ply",
    "binary ply",
    "viewer",
  ],
})
