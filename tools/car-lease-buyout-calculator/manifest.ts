import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "car",
  relatedTools: [
    "car-lease-calculator",
    "auto-loan-calculator",
    "car-ownership-cost-calculator",
  ],
  tags: [
    "car lease buyout calculator",
    "lease end",
    "buy or return leased car",
    "residual value",
    "lease equity",
    "disposition fee",
    "excess mileage",
    "wear and tear",
  ],
})
