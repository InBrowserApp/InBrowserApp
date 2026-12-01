import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators"],
  relatedTools: ["compound-interest-calculator", "bill-splitter"],
  icon: "calculator",
  tags: [
    "loan",
    "amortization",
    "monthly payment",
    "equal principal",
    "interest rate",
    "mortgage",
  ],
})
