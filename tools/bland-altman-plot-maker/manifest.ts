import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "spreadsheet"],
  relatedGroups: ["data-statistics"],
  icon: "chart-scatter",
  relatedTools: [
    "paired-t-test-calculator",
    "scatter-plot-maker",
    "qq-plot-maker",
    "histogram-maker",
  ],
  tags: [
    "Bland-Altman plot",
    "limits of agreement",
    "mean difference plot",
    "Tukey mean-difference plot",
    "method comparison",
    "paired measurements",
    "measurement bias",
  ],
})
