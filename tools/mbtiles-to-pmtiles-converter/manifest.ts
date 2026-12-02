import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["map-tile-archives"],
  relatedTools: ["pmtiles-viewer", "mbtiles-viewer"],
  category: "geo",
  icon: "layers",
  tags: [
    "mbtiles",
    "pmtiles",
    "map tiles",
    "convert",
    "vector tiles",
    "raster",
    "mvt",
    "web maps",
  ],
})
