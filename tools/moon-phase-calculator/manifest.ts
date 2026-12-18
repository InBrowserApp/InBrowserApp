import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["time"],
  icon: "moon",
  relatedTools: [
    "chinese-lunar-calendar-converter",
    "world-clock",
    "time-zone-converter",
  ],
  tags: [
    "moon phase today",
    "moon phase calculator",
    "lunar phases",
    "full moon",
    "new moon",
    "moon illumination",
    "waxing",
    "waning",
    "astronomy",
    "next full moon",
  ],
})
