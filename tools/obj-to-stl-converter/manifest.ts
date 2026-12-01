import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["stl-viewer", "stl-to-obj-converter"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: ["obj", "stl", "obj to stl", "3d", "mesh", "conversion", "3d printing"],
})
