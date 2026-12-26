import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "droplets",
  tags: [
    "water heating time",
    "kettle boiling time",
    "electric water heater",
    "tank heating",
    "kWh",
    "heater wattage",
    "water temperature rise",
    "thermal energy",
  ],
  relatedTools: [
    "water-boiling-point-calculator",
    "specific-heat-calculator",
    "electricity-cost-calculator",
    "tank-volume-calculator",
  ],
})
