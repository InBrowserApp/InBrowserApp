import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["spreadsheet"],
  icon: "map",
  relatedGroups: ["geospatial-conversion"],
  relatedTools: [
    "kml-viewer",
    "kml-to-csv-converter",
    "csv-excel-coordinate-map",
    "csv-to-gpx-converter",
  ],
  tags: [
    "CSV to KML",
    "Google Earth",
    "spreadsheet coordinates",
    "latitude",
    "longitude",
    "placemarks",
    "path",
    "LineString",
    "TSV",
  ],
})
