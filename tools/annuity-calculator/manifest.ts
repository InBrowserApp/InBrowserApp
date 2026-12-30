import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "landmark",
  relatedGroups: ["interest-calculations"],
  tags: [
    "annuity calculator",
    "ordinary annuity",
    "annuity due",
    "present value",
    "future value",
    "annuity payment",
    "PV",
    "FV",
    "PMT",
    "fixed payments",
  ],
  relatedTools: [
    "npv-calculator",
    "compound-interest-calculator",
    "savings-withdrawal-calculator",
    "retirement-calculator",
  ],
})
