import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "bike",
  tags: [
    "cycling TSS calculator",
    "training stress score",
    "cycling training load",
    "intensity factor",
    "normalized power",
    "FTP",
    "Garmin FIT",
    "bike training",
  ],
  relatedTools: [
    "cycling-power-zone-calculator",
    "fit-viewer",
    "fit-to-csv-converter",
    "heart-rate-zone-calculator",
  ],
})
