import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "battery-charging",
  relatedTools: [
    "battery-runtime-calculator",
    "battery-pack-calculator",
    "watts-to-amps-calculator",
    "electricity-cost-calculator",
  ],
  tags: [
    "power bank calculator",
    "phone charges",
    "portable charger",
    "mAh to Wh",
    "charging efficiency",
    "power bank capacity",
    "battery energy",
    "travel charger",
  ],
})
