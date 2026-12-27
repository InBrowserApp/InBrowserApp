import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "route",
  relatedGroups: ["coordinate-conversion"],
  relatedTools: [
    "geojson-viewer",
    "csv-to-gpx-converter",
    "latitude-longitude-distance-calculator",
  ],
  tags: [
    "encoded polyline",
    "polyline6",
    "polyline decoder",
    "Google Maps",
    "OSRM",
    "route",
    "latitude longitude",
  ],
})
