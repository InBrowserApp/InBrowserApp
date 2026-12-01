import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dxf-viewer", "dwg-to-dxf-converter"],
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "arrow-left-right",
  tags: ["dxf", "svg", "cad", "vector", "drawing", "layers", "convert"],
})
