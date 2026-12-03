import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geotiff-processing"],
  relatedTools: ["geotiff-viewer", "geotiff-cropper", "gpx-viewer"],
  category: "geo",
  icon: "chart-spline",
  tags: [
    "dem",
    "geotiff",
    "elevation",
    "terrain",
    "profile",
    "slope",
    "csv",
    "gis",
  ],
})
