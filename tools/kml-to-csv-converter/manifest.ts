import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  relatedGroups: ["geospatial-conversion"],
  tags: [
    "KML to CSV",
    "KMZ to CSV",
    "Google Earth to Excel",
    "latitude longitude",
    "placemark coordinates",
    "polygon vertices",
    "track",
  ],
  relatedTools: [
    "kml-viewer",
    "csv-excel-coordinate-map",
    "kml-geojson-converter",
    "gpx-to-csv-converter",
  ],
})
