import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "pill",
  tags: [
    "printable medication tracker",
    "weekly medication chart",
    "medicine checklist",
    "medication log",
    "pill tracker",
    "medication schedule template",
    "caregiver",
    "PDF",
  ],
  relatedTools: [
    "printable-blood-pressure-log",
    "printable-weekly-schedule",
    "printable-monthly-calendar",
  ],
})
