import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["mesh-inspection"],
  relatedTools: ["mesh-inspector", "mesh-simplifier"],
  category: "3d-cad",
  icon: "columns-2",
  tags: [
    "3d model",
    "compare",
    "mesh",
    "stl",
    "obj",
    "glb",
    "3mf",
    "dimensions",
    "triangle count",
  ],
})
