import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["spreadsheet"],
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "linear-regression-calculator",
    "standard-deviation-percentile-calculator",
    "box-plot-maker",
    "csv-editor",
  ],
  icon: "grid-3x3",
  tags: [
    "correlation matrix",
    "correlation coefficient",
    "Pearson r",
    "Spearman rank",
    "correlation heatmap",
    "pairwise correlation",
  ],
})
