import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  icon: "route",
  relatedGroups: ["coordinate-conversion"],
  tags: [
    "latitude longitude distance calculator",
    "GPS coordinates",
    "distance between coordinates",
    "geodesic",
    "initial bearing",
    "azimuth",
    "midpoint",
    "WGS 84",
    "nautical miles",
  ],
  relatedTools: [
    "dms-coordinate-converter",
    "epsg-coordinate-transformer",
    "polygon-area-perimeter-calculator",
    "distance-and-midpoint-calculator",
  ],
})
