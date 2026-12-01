import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geojson-data"],
  relatedTools: ["gpx-viewer", "geojson-viewer"],
  category: "geo",
  secondaryCategories: ["json"],
  icon: "route",
  tags: [
    "gpx",
    "geojson",
    "gps",
    "converter",
    "track",
    "route",
    "waypoint",
    "gis",
  ],
})
