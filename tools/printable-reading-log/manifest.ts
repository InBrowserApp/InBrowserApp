import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "book-open",
  tags: [
    "printable reading log",
    "weekly reading log",
    "reading tracker",
    "reading journal",
    "reading minutes",
    "book log",
    "home reading",
    "PDF",
  ],
  relatedTools: [
    "reading-plan-calculator",
    "reading-speed-test",
    "printable-weekly-schedule",
  ],
})
