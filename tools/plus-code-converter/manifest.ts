import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  icon: "map",
  relatedGroups: ["coordinate-conversion"],
  relatedTools: [
    "dms-coordinate-converter",
    "latitude-longitude-distance-calculator",
    "geohash-encoder-decoder",
    "epsg-coordinate-transformer",
  ],
  tags: [
    "Plus Code",
    "Open Location Code",
    "OLC",
    "Google Maps Plus Codes",
    "coordinates",
    "latitude longitude",
    "short code",
    "GPS",
  ],
})
