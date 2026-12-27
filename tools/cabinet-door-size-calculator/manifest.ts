import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "columns-2",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "cut-list-optimizer",
    "feet-and-inches-calculator",
    "board-foot-calculator",
    "linear-cut-list-optimizer",
  ],
  tags: [
    "cabinet door size calculator",
    "cabinet door overlay",
    "inset doors",
    "cupboard doors",
    "double doors",
    "center gap",
    "woodworking",
    "replacement doors",
  ],
})
