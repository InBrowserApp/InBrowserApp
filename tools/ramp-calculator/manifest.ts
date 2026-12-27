import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "triangle-right",
  tags: [
    "ramp calculator",
    "ramp length",
    "wheelchair ramp slope",
    "ramp gradient",
    "rise and run",
    "slope ratio",
    "percent grade",
    "loading ramp",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "stair-calculator",
    "right-triangle-calculator",
    "unit-converter",
    "roof-pitch-calculator",
  ],
})
