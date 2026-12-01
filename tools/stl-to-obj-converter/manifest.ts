import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["obj-viewer", "obj-to-stl-converter"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: ["stl", "obj", "stl to obj", "3d", "mesh", "conversion", "3d printing"],
})
