import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "activity",
  tags: [
    "Strava stats",
    "Strava activities.csv",
    "Strava year in sport",
    "Strava wrapped",
    "Strava export analysis",
    "yearly mileage",
    "running distance",
    "cycling statistics",
    "elevation gain",
  ],
  relatedTools: [
    "fit-viewer",
    "fit-to-csv-converter",
    "running-pace-calculator",
    "cycling-power-calculator",
  ],
})
