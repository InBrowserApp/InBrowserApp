import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "fence",
  relatedGroups: ["construction-materials"],
  relatedTools: [
    "feet-and-inches-calculator",
    "concrete-calculator",
    "polygon-area-perimeter-calculator",
    "board-foot-calculator",
  ],
  tags: [
    "fence post calculator",
    "fence post spacing",
    "fencing calculator",
    "fence layout",
    "post centers",
    "fence panels",
    "post count",
  ],
})
