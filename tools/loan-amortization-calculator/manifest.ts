import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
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
