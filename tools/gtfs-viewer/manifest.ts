import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "geo",
  icon: "route",
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["geojson-viewer", "archive-viewer", "csv-to-json-converter"],
  tags: [
    "gtfs",
    "schedule",
    "timetable",
    "transit",
    "bus",
    "route map",
    "stops",
    "trips",
    "zip",
    "viewer",
  ],
})
