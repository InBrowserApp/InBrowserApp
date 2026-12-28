import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "geo",
  icon: "grid-3x3",
  relatedGroups: ["coordinate-conversion"],
  relatedTools: [
    "mbtiles-viewer",
    "pmtiles-viewer",
    "epsg-coordinate-transformer",
    "geohash-encoder-decoder",
  ],
  tags: [
    "XYZ tile calculator",
    "lat lon to tile",
    "Slippy Map",
    "Web Mercator",
    "OpenStreetMap",
    "z/x/y",
    "TMS",
    "quadkey",
    "tile bounds",
    "EPSG:3857",
  ],
})
