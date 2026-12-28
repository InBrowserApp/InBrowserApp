import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "bike",
  tags: [
    "watts per kg calculator",
    "cycling power to weight ratio",
    "W/kg",
    "watt per kilo",
    "FTP",
    "cycling watts",
    "indoor cycling",
  ],
  relatedTools: [
    "cycling-power-zone-calculator",
    "cycling-tss-calculator",
    "fit-viewer",
    "bike-gear-calculator",
  ],
})
