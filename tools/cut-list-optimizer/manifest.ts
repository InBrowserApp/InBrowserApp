import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["diagram"],
  icon: "layout-grid",
  tags: [
    "woodworking",
    "plywood",
    "cabinet",
    "sheet cutting",
    "cut list",
    "nesting",
    "kerf",
  ],
  relatedTools: ["tile-layout-planner", "cad-measurement", "unit-converter"],
})
