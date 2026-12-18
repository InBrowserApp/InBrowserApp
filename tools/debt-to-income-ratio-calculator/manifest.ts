import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "badge-percent",
  relatedTools: [
    "mortgage-calculator",
    "monthly-budget-calculator",
    "loan-payoff-calculator",
    "hourly-to-salary-calculator",
  ],
  tags: [
    "debt to income ratio",
    "DTI calculator",
    "monthly debt payments",
    "gross monthly income",
    "housing ratio",
    "front-end ratio",
    "back-end ratio",
    "mortgage",
  ],
})
