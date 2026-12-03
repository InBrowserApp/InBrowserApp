import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["math"],
  icon: "ruler",
  relatedGroups: ["geojson-data"],
  relatedTools: [
    "geojson-viewer",
    "epsg-coordinate-transformer",
    "shapefile-geojson-converter",
  ],
  tags: [
    "polygon",
    "area",
    "perimeter",
    "geodesic",
    "coordinates",
    "geojson",
    "hectares",
    "acres",
  ],
})
