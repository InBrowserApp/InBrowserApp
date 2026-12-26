import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  icon: "compass",
  relatedGroups: ["coordinate-conversion"],
  relatedTools: [
    "latitude-longitude-distance-calculator",
    "dms-coordinate-converter",
    "epsg-coordinate-transformer",
  ],
  tags: [
    "destination point calculator",
    "bearing and distance",
    "GPS coordinates",
    "project waypoint",
    "geocaching",
    "forward geodesic",
    "azimuth",
    "latitude longitude",
    "WGS 84",
  ],
})
