import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  secondaryCategories: ["json"],
  icon: "arrow-left-right",
  relatedGroups: ["geospatial-conversion", "geojson-data"],
  relatedTools: ["geopackage-viewer", "geojson-viewer", "geojson-reprojector"],
  tags: [
    "geopackage",
    "gpkg",
    "geojson",
    "converter",
    "sqlite",
    "gis",
    "vector",
    "wgs84",
  ],
})
