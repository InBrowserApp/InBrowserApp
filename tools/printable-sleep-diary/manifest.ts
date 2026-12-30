import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "moon",
  tags: [
    "printable sleep diary",
    "sleep log",
    "sleep tracker",
    "sleep journal",
    "sleep quality",
    "weekly sleep chart",
    "PDF",
  ],
  relatedTools: [
    "sleep-calculator",
    "caffeine-half-life-calculator",
    "printable-weekly-schedule",
  ],
})
