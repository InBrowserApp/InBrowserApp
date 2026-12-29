import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "arrow-left-right",
  relatedGroups: ["unit-conversion"],
  relatedTools: [
    "inclined-plane-calculator",
    "force-calculator",
    "work-and-power-calculator",
  ],
  tags: [
    "friction calculator",
    "kinetic friction",
    "sliding friction",
    "maximum static friction",
    "coefficient of friction",
    "normal force",
    "classical mechanics",
  ],
})
