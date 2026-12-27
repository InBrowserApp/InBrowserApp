import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "piggy-bank",
  relatedTools: [
    "retirement-calculator",
    "job-offer-comparison-calculator",
    "compound-interest-calculator",
    "monthly-budget-calculator",
  ],
  tags: [
    "401k match",
    "401(k) employer match",
    "matching contributions",
    "company match",
    "paycheck",
    "tiered match",
    "retirement savings",
  ],
})
