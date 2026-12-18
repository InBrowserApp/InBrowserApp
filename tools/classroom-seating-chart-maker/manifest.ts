import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "random",
  secondaryCategories: ["pdf"],
  icon: "layout-grid",
  relatedGroups: ["random-selection"],
  relatedTools: [
    "random-team-generator",
    "random-name-picker",
    "printable-weekly-schedule",
    "wedding-seating-chart-maker",
  ],
  tags: [
    "classroom seating chart",
    "random seating plan",
    "student seating arrangement",
    "desk layout",
    "seat generator",
    "teacher",
    "printable",
    "PDF",
  ],
})
