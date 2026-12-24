import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["finance"],
  icon: "battery-charging",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "electricity-cost-calculator",
    "fuel-cost-calculator",
    "fuel-economy-calculator",
    "unit-converter",
  ],
  tags: [
    "EV charging time calculator",
    "electric car",
    "battery charge time",
    "charging cost",
    "state of charge",
    "kWh",
    "charger power",
    "charging efficiency",
  ],
})
