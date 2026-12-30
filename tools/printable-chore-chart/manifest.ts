import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "house",
  tags: [
    "printable chore chart",
    "weekly chore chart",
    "chore chart maker",
    "family chore chart",
    "household chores",
    "roommate cleaning schedule",
    "chore checklist",
    "blank chore chart",
    "PDF",
  ],
  relatedTools: [
    "printable-weekly-schedule",
    "weekly-meal-planner",
    "printable-checklist-maker",
    "habit-tracker",
  ],
})
