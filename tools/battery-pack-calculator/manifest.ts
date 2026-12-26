import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "battery-medium",
  tags: [
    "battery pack calculator",
    "series parallel battery calculator",
    "18650",
    "21700",
    "LiFePO4",
    "10S3P",
    "cell count",
    "battery capacity",
    "mAh",
    "watt hours",
  ],
  relatedTools: [
    "battery-runtime-calculator",
    "dc-circuit-lab",
    "electricity-cost-calculator",
    "ohms-law-calculator",
  ],
})
