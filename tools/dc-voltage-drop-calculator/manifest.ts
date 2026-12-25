import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "zap",
  tags: [
    "DC voltage drop calculator",
    "cable loss",
    "wire resistance",
    "AWG",
    "copper wire",
    "aluminum",
    "12V",
    "voltage at load",
  ],
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "ohms-law-calculator",
    "watts-to-amps-calculator",
    "battery-runtime-calculator",
  ],
})
