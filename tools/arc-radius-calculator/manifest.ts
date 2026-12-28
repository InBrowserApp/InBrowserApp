import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "radius",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "circle-calculator",
    "right-triangle-calculator",
    "unit-converter",
  ],
  tags: [
    "arc radius calculator",
    "radius from chord and height",
    "sagitta",
    "circular segment area",
    "arc length",
    "central angle",
    "arch rise",
  ],
})
