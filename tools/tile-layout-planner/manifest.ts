import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "layout-grid",
  tags: ["tile", "floor", "wall", "grout", "layout", "cut list"],
  relatedTools: ["floor-plan-measurement", "cad-measurement"],
})
