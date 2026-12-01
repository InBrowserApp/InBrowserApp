import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["gpx-to-geojson-converter", "geojson-viewer"],
  category: "geo",
  icon: "route",
  tags: [
    "gpx",
    "gps",
    "track",
    "route",
    "elevation",
    "hiking",
    "cycling",
    "map",
    "viewer",
  ],
})
