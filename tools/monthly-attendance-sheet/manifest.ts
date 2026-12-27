import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "calendar-days",
  tags: [
    "attendance sheet generator",
    "monthly attendance sheet",
    "class attendance register",
    "student attendance",
    "roll call",
    "attendance tracker",
    "printable roster",
    "attendance template",
    "PDF",
  ],
  relatedTools: [
    "sign-in-sheet-generator",
    "classroom-seating-chart-maker",
    "attendance-calculator",
    "printable-monthly-calendar",
  ],
})
