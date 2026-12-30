import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "wrench",
  tags: [
    "vehicle maintenance log",
    "car maintenance log template",
    "service history",
    "repair records",
    "oil change log",
    "odometer",
    "printable",
    "PDF",
  ],
  relatedTools: [
    "printable-mileage-log",
    "fuel-economy-calculator",
    "fuel-cost-calculator",
    "printable-expense-tracker",
  ],
})
