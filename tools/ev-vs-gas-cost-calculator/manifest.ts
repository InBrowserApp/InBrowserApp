import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "car",
  relatedTools: [
    "ev-charging-time-calculator",
    "fuel-cost-calculator",
    "fuel-economy-calculator",
    "electricity-cost-calculator",
  ],
  tags: [
    "EV vs gas",
    "electric car",
    "petrol vs electric",
    "charging cost",
    "gasoline",
    "fuel savings",
    "electricity price",
    "annual mileage",
  ],
})
