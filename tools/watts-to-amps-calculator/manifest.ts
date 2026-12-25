import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "zap",
  tags: [
    "watts to amps",
    "amps to watts",
    "kW to A",
    "power factor",
    "three phase",
    "AC",
    "DC",
    "apparent power",
  ],
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "ohms-law-calculator",
    "electricity-cost-calculator",
    "voltage-divider-calculator",
  ],
})
