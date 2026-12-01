import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["coordinate-conversion"],
  relatedTools: ["epsg-coordinate-transformer"],
  category: "geo",
  icon: "compass",
  tags: [
    "gps",
    "dms",
    "dd",
    "latitude",
    "longitude",
    "decimal",
    "degrees",
    "minutes",
    "seconds",
    "coordinates",
    "converter",
  ],
})
