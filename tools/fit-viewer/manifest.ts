import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["gpx-viewer", "gpx-to-geojson-converter"],
  category: "geo",
  icon: "activity",
  tags: ["fit", "fit to gpx", "garmin", "gps", "activity", "course", "map"],
})
