import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-pen-line",
  relatedTools: [
    "attendance-calculator",
    "classroom-seating-chart-maker",
    "place-card-maker",
    "printable-weekly-schedule",
  ],
  tags: [
    "sign-in sheet",
    "sign in sheet template",
    "attendance sheet",
    "meeting sign-in",
    "visitor log",
    "sign out sheet",
    "event registration",
    "printable PDF",
  ],
})
