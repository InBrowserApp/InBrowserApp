import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "contact-round",
  tags: [
    "place cards",
    "folded name cards",
    "name tents",
    "wedding",
    "table names",
    "guests",
    "printable template",
    "PDF",
  ],
  relatedTools: [
    "wedding-seating-chart-maker",
    "classroom-seating-chart-maker",
    "business-card-maker",
  ],
})
