import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["data-statistics", "math-calculators"],
  relatedTools: ["csv-random-sampler", "probability-distribution-calculator"],
  icon: "contact-round",
  tags: [
    "sample size",
    "survey sample size",
    "confidence level",
    "margin of error",
    "population proportion",
    "finite population correction",
  ],
})
