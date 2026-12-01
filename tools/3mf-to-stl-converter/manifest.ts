import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["stl-viewer", "stl-to-3mf-converter"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: ["3mf", "stl", "3mf to stl", "3d printing", "mesh", "conversion"],
})
