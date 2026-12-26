import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math"],
  icon: "percent",
  tags: [
    "percent error",
    "percentage error",
    "relative error",
    "absolute error",
    "experimental value",
    "accepted value",
    "measurement",
  ],
  relatedTools: [
    "significant-figures-calculator",
    "standard-deviation-percentile-calculator",
    "percentage-change-calculator",
    "percentage-calculator",
  ],
})
