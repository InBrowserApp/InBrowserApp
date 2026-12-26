import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "messages-square",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "survey-sample-size-calculator",
    "customer-churn-rate-calculator",
    "csv-random-sampler",
    "percentage-calculator",
  ],
  tags: [
    "NPS calculator",
    "Net Promoter Score",
    "customer feedback",
    "survey ratings",
    "promoters",
    "passives",
    "detractors",
    "customer loyalty",
  ],
})
