import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["financial-calculators", "unit-conversion"],
  relatedTools: ["unit-converter", "unit-price-calculator"],
  icon: "zap",
  tags: [
    "electricity",
    "energy cost",
    "kWh",
    "watt",
    "appliance",
    "electricity bill",
  ],
})
