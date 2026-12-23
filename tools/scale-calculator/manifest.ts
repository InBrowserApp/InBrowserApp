import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad", "geo"],
  icon: "ruler",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "ratio-calculator",
    "unit-converter",
    "online-ruler",
    "graph-paper-generator",
  ],
  tags: [
    "scale calculator",
    "scale conversion",
    "scale factor",
    "map scale",
    "model scale",
    "floor plan",
    "drawing scale",
    "architectural scale",
  ],
})
