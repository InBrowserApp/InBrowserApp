import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
  relatedTools: ["compound-interest-calculator", "cagr-calculator"],
  icon: "piggy-bank",
  tags: [
    "savings goal",
    "monthly savings",
    "savings target",
    "monthly deposit",
    "savings plan",
    "compound interest",
    "emergency fund",
  ],
})
