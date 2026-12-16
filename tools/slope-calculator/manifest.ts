import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "linear-regression-calculator",
    "right-triangle-calculator",
    "fraction-calculator",
  ],
  icon: "triangle-right",
  tags: [
    "slope calculator",
    "gradient of a line",
    "rise over run",
    "two points",
    "slope intercept form",
    "line equation",
    "coordinate geometry",
  ],
})
