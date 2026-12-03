import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math", "diagram"],
  relatedGroups: ["data-statistics"],
  icon: "chart-spline",
  tags: [
    "error bar graph",
    "measurement data",
    "standard deviation",
    "standard error",
    "asymmetric error bars",
    "CSV chart",
  ],
  relatedTools: [
    "standard-deviation-percentile-calculator",
    "plot-digitizer",
    "csv-editor",
  ],
})
