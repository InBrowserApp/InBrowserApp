import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "bike",
  tags: [
    "cycling power zones",
    "FTP calculator",
    "functional threshold power",
    "zone 2 watts",
    "20 minute FTP test",
    "Coggan",
    "indoor cycling",
    "power meter",
  ],
  relatedTools: [
    "heart-rate-zone-calculator",
    "bike-gear-calculator",
    "interval-timer",
    "fit-viewer",
  ],
})
