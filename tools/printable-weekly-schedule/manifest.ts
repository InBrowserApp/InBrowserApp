import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["pdf"],
  icon: "calendar-clock",
  tags: [
    "weekly schedule",
    "hourly planner",
    "blank timetable",
    "time blocking",
    "class schedule",
    "printable planner",
    "A4",
    "US Letter",
    "PDF",
  ],
  relatedTools: [
    "printable-monthly-calendar",
    "rotating-shift-schedule-generator",
    "online-to-do-list",
  ],
})
