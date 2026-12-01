import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["mesh-inspection"],
  relatedTools: ["mesh-simplifier", "stl-mesh-repair"],
  category: "3d-cad",
  icon: "scan-line",
  tags: [
    "mesh",
    "stl",
    "obj",
    "3d printing",
    "volume",
    "surface area",
    "topology",
    "watertight",
    "manifold",
  ],
})
