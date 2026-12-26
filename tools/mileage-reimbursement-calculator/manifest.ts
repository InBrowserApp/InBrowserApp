import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "car",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "fuel-cost-calculator",
    "fuel-economy-calculator",
    "group-expense-calculator",
    "work-hours-calculator",
  ],
  tags: [
    "mileage reimbursement",
    "mileage calculator",
    "mileage log",
    "business mileage",
    "mileage allowance",
    "travel expenses",
    "rate per mile",
    "kilometer allowance",
  ],
})
