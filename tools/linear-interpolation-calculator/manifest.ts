import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations", "data-statistics"],
  relatedTools: [
    "slope-calculator",
    "linear-regression-calculator",
    "line-graph-maker",
  ],
  icon: "chart-line",
  tags: [
    "linear interpolation",
    "interpolate between two points",
    "linear extrapolation",
    "lookup table",
    "piecewise linear",
    "estimate y",
  ],
})
