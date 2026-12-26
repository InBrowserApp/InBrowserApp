import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["geo"],
  icon: "table-2",
  relatedTools: [
    "fit-viewer",
    "gpx-to-csv-converter",
    "csv-to-xlsx-converter",
    "csv-editor",
  ],
  tags: [
    "FIT to CSV",
    "Garmin FIT",
    "activity",
    "record",
    "heart rate",
    "cycling power",
    "cadence",
    "GPS",
    "Excel",
    "indoor trainer",
  ],
})
