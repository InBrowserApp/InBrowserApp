import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "badge-percent",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "compound-interest-calculator",
    "savings-goal-calculator",
    "simple-interest-calculator",
  ],
  tags: [
    "APY",
    "annual percentage yield",
    "effective annual rate",
    "EAR",
    "nominal interest rate",
    "savings rate",
    "compounding frequency",
  ],
})
