import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["geo"],
  icon: "table-2",
  relatedTools: [
    "tcx-viewer",
    "fit-to-csv-converter",
    "csv-to-xlsx-converter",
    "csv-editor",
  ],
  tags: [
    "TCX to CSV",
    "Garmin TCX",
    "activity",
    "Training Center XML",
    "heart rate",
    "cycling power",
    "cadence",
    "GPS",
    "Excel",
    "indoor trainer",
  ],
})
