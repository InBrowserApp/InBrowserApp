import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["stl-viewer", "step-viewer"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: [
    "step",
    "stp",
    "stl",
    "step to stl",
    "stp to stl",
    "cad",
    "3d printing",
    "mesh",
  ],
})
