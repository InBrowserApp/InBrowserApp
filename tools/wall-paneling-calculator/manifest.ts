import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "layout-grid",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "linear-cut-list-optimizer",
    "wall-stud-calculator",
    "feet-and-inches-calculator",
    "picture-spacing-calculator",
  ],
  tags: [
    "wall paneling calculator",
    "wall panelling calculator",
    "wainscoting calculator",
    "board and batten spacing",
    "accent wall grid",
    "rails and stiles",
    "trim cut list",
  ],
})
