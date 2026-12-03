import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["map-tile-archives"],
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
