import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["geojson-viewer"],
  category: "geo",
  icon: "map",
  tags: [
    "openstreetmap",
    "osm",
    "pbf",
    "osm.pbf",
    "extract",
    "map",
    "preview",
    "viewer",
    "nodes",
    "ways",
    "relations",
  ],
})
