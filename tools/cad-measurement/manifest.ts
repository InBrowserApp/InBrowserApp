import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "ruler",
  tags: ["cad", "measure", "distance", "area", "perimeter", "dwg", "dxf", "2d"],
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dxf-viewer", "dwg-viewer", "dxf-drawing-comparison"],
})
