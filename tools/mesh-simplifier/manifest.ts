import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["mesh-inspection"],
  relatedTools: ["mesh-inspector", "3d-model-comparison"],
  category: "3d-cad",
  icon: "layers",
  tags: [
    "stl",
    "obj",
    "mesh decimation",
    "polygon reduction",
    "triangle count",
    "3d printing",
    "simplify mesh",
  ],
})
