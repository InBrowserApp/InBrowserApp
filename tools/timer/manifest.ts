import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["timers"],
  relatedTools: ["stopwatch", "duration-calculator"],
  icon: "clock3",
  tags: ["time", "timer", "countdown", "alarm", "fullscreen"],
})
