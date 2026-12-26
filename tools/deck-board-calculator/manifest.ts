import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "columns-2",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "linear-cut-list-optimizer",
    "board-foot-calculator",
    "baluster-spacing-calculator",
    "feet-and-inches-calculator",
  ],
  tags: [
    "deck board calculator",
    "decking calculator",
    "deck materials",
    "composite decking",
    "deck board spacing",
    "decking cost",
    "deck layout",
  ],
})
