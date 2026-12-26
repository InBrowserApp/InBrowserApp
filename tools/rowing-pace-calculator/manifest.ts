import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["games"],
  icon: "gauge",
  tags: [
    "rowing pace",
    "indoor rowing",
    "rowing machine",
    "500m split",
    "2k erg",
    "Concept2",
    "watts",
    "ergometer",
  ],
  relatedTools: [
    "interval-timer",
    "stopwatch",
    "fit-viewer",
    "running-pace-calculator",
  ],
})
