import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "activity",
  relatedTools: ["running-pace-calculator", "interval-timer", "fit-viewer"],
  tags: [
    "heart rate zones",
    "target heart rate",
    "Zone 2",
    "maximum heart rate",
    "resting heart rate",
    "Karvonen",
    "HRR",
    "heart rate reserve",
    "running",
    "cycling",
    "bpm",
  ],
})
