import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "arrow-left-right",
  relatedGroups: ["coordinate-conversion"],
  relatedTools: ["dms-coordinate-converter", "epsg-coordinate-transformer"],
  tags: [
    "wgs84",
    "wgs 84",
    "gcj-02",
    "gcj02",
    "gps",
    "amap",
    "china",
    "coordinates",
    "火星坐标",
    "converter",
  ],
})
