import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "sun",
  relatedTools: [
    "electricity-cost-calculator",
    "roof-pitch-calculator",
    "battery-runtime-calculator",
  ],
  tags: [
    "solar panel calculator",
    "how many solar panels do I need",
    "photovoltaic",
    "PV system size",
    "peak sun hours",
    "solar energy",
    "solar output",
    "kWh",
    "kWp",
  ],
})
