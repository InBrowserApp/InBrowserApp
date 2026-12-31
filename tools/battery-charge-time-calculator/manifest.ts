import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["time"],
  icon: "battery-charging",
  relatedTools: [
    "battery-runtime-calculator",
    "power-bank-calculator",
    "battery-pack-calculator",
    "ev-charging-time-calculator",
  ],
  tags: [
    "battery charge time calculator",
    "battery charging time",
    "charging current",
    "charging speed",
    "state of charge",
    "time to full",
    "mAh",
    "Ah",
    "Wh",
    "amps",
    "watts",
    "power bank",
  ],
})
