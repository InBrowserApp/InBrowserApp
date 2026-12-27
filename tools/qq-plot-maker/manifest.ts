import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "chart-scatter",
  relatedTools: [
    "histogram-maker",
    "box-plot-maker",
    "standard-deviation-percentile-calculator",
    "z-score-calculator",
  ],
  tags: [
    "Q-Q plot maker",
    "quantile-quantile plot",
    "normal probability plot",
    "normal QQ plot",
    "two-sample QQ plot",
    "normality check",
    "residuals",
  ],
})
