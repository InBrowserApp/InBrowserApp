import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["image"],
  icon: "camera",
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["exif-viewer", "geojson-viewer", "csv-excel-coordinate-map"],
  tags: [
    "photo",
    "gps",
    "exif",
    "location",
    "geotag",
    "map",
    "heic",
    "geojson",
  ],
})
