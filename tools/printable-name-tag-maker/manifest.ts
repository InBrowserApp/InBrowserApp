import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "contact-round",
  tags: [
    "name tags",
    "name badges",
    "conference",
    "event",
    "badge inserts",
    "printable template",
    "PDF",
  ],
  relatedTools: [
    "sign-in-sheet-generator",
    "place-card-maker",
    "business-card-maker",
  ],
})
