import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "activity",
  tags: [
    "Apple Health to CSV",
    "export.xml",
    "HealthKit",
    "iPhone health data",
    "Apple Watch",
    "steps",
    "heart rate",
    "Excel",
  ],
  relatedTools: [
    "csv-editor",
    "csv-to-xlsx-converter",
    "xml-to-csv-converter",
    "fit-to-csv-converter",
  ],
})
