import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["stl-viewer", "mesh-inspector"],
  category: "3d-cad",
  icon: "wrench",
  tags: ["stl", "mesh", "repair", "3d printing", "topology", "winding"],
})
