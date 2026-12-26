import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "columns-2",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "drywall-calculator",
    "board-foot-calculator",
    "feet-and-inches-calculator",
  ],
  tags: [
    "wall stud calculator",
    "framing calculator",
    "stud count",
    "on center spacing",
    "wall framing",
    "timber studs",
    "2x4",
    "2x6",
  ],
})
