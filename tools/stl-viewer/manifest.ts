import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["stl-mesh-repair", "stl-cut-and-scale"],
  category: "3d-cad",
  icon: "box",
  tags: [
    "stl",
    "3d",
    "mesh",
    "3d printing",
    "triangles",
    "binary stl",
    "ascii stl",
    "viewer",
  ],
})
