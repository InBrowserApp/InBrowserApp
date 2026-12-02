import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-conversion"],
  relatedTools: [
    "kml-geojson-converter",
    "archive-viewer",
    "gpx-kml-converter",
  ],
  category: "geo",
  icon: "archive",
  tags: [
    "kml",
    "kmz",
    "google earth",
    "map",
    "zip",
    "compress",
    "extract",
    "convert",
  ],
})
