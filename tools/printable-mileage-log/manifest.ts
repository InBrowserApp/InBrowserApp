import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "car",
  tags: [
    "printable mileage log",
    "mileage log template",
    "vehicle logbook",
    "business mileage tracker",
    "trip log",
    "odometer readings",
    "mileage record sheet",
    "PDF",
  ],
  relatedTools: [
    "mileage-reimbursement-calculator",
    "fuel-economy-calculator",
    "fuel-cost-calculator",
  ],
})
