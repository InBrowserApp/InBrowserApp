import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing", "map-tile-archives"],
  relatedTools: ["mbtiles-viewer", "geopackage-viewer"],
  category: "geo",
  icon: "layers",
  tags: [
    "pmtiles",
    "protomaps",
    "raster",
    "mvt",
    "mlt",
    "vector tiles",
    "map viewer",
  ],
})
