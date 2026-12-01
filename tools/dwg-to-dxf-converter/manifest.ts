import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["cad-drawings"],
  relatedTools: ["dxf-viewer", "dwg-viewer"],
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "arrow-left-right",
  tags: ["dwg", "dxf", "dwg to dxf", "autocad", "cad", "drawing", "convert"],
})
