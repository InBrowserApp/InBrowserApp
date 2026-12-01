import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["stl-viewer", "stl-mesh-repair"],
  category: "3d-cad",
  icon: "scissors",
  tags: [
    "stl",
    "cut",
    "split",
    "scale",
    "resize",
    "3d printing",
    "cutting plane",
  ],
})
