import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "layers",
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: [
    "kml-geojson-converter",
    "kml-kmz-converter",
    "geojson-viewer",
  ],
  tags: ["kml", "kmz", "google earth", "map", "placemark", "gis", "viewer"],
})
