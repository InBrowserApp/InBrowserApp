import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "cake-slice",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "recipe-scaler",
    "bakers-percentage-calculator",
    "area-calculator",
    "unit-converter",
  ],
  tags: [
    "cake pan converter",
    "cake tin conversion",
    "baking pan sizes",
    "round to square pan",
    "cake recipe calculator",
    "cake pan substitution",
  ],
})
