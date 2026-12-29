import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "list-todo",
  tags: [
    "printable checklist",
    "blank checklist template",
    "checklist maker",
    "packing list",
    "checkboxes",
    "to-do list PDF",
  ],
  relatedTools: [
    "online-to-do-list",
    "printable-weekly-schedule",
    "printable-monthly-calendar",
  ],
})
