import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["stl-printing"],
  relatedTools: ["3mf-viewer", "3mf-to-stl-converter"],
  category: "3d-cad",
  icon: "arrow-left-right",
  tags: ["stl", "3mf", "stl to 3mf", "3d printing", "mesh", "conversion"],
})
