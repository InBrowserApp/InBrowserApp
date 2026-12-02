import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geojson-data", "geospatial-conversion"],
  relatedTools: [
    "geojson-viewer",
    "json-to-csv-converter",
    "geojson-validator",
  ],
  category: "geo",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: [
    "geojson",
    "csv",
    "attribute table",
    "feature properties",
    "convert",
    "export",
    "gis",
    "spreadsheet",
  ],
})
