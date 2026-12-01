import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["coordinate-conversion"],
  relatedTools: ["dms-coordinate-converter"],
  category: "geo",
  icon: "globe",
  tags: [
    "epsg",
    "crs",
    "coordinates",
    "projection",
    "wgs84",
    "utm",
    "web-mercator",
    "gis",
    "converter",
  ],
})
