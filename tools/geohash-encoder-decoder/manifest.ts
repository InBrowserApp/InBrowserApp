import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "map",
  relatedGroups: ["coordinate-conversion"],
  relatedTools: [
    "dms-coordinate-converter",
    "latitude-longitude-distance-calculator",
    "epsg-coordinate-transformer",
  ],
  tags: [
    "geohash",
    "geohash decoder",
    "latitude longitude",
    "GPS",
    "bounding box",
    "geohash precision",
    "PostGIS",
    "Elasticsearch",
  ],
})
