import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing", "map-tile-archives"],
  relatedTools: ["pmtiles-viewer", "geopackage-viewer", "geojson-viewer"],
  category: "geo",
  icon: "layers",
  tags: [
    "mbtiles",
    "sqlite",
    "raster",
    "mvt",
    "vector tiles",
    "offline map",
    "viewer",
  ],
})
