import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "zap",
  tags: [
    "power factor calculator",
    "power factor correction",
    "kW to kVA",
    "kVAR calculator",
    "active power",
    "apparent power",
    "reactive power",
    "power triangle",
    "cos phi",
    "lagging PF",
  ],
  relatedTools: [
    "watts-to-amps-calculator",
    "electricity-cost-calculator",
    "ohms-law-calculator",
  ],
})
