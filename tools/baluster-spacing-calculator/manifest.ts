import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "fence",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "fence-post-calculator",
    "feet-and-inches-calculator",
    "stair-calculator",
    "linear-cut-list-optimizer",
  ],
  tags: [
    "baluster spacing calculator",
    "spindle spacing",
    "deck railing",
    "baluster count",
    "picket spacing",
    "equal gaps",
    "center marks",
    "woodworking",
  ],
})
