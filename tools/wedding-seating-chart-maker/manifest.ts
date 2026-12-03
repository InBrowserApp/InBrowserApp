import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  icon: "layout-grid",
  relatedTools: ["csv-editor", "csv-to-xlsx-converter", "ical-event-generator"],
  tags: [
    "wedding",
    "event",
    "wedding seating chart",
    "event seating plan",
    "seating chart maker",
    "table plan",
    "guests",
    "check-in",
    "csv",
  ],
})
