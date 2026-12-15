import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["timers"],
  relatedTools: [
    "timer",
    "stopwatch",
    "work-hours-calculator",
    "duration-calculator",
  ],
  icon: "timer",
  tags: [
    "pomodoro",
    "focus timer",
    "study timer",
    "short break",
    "long break",
    "productivity",
    "time management",
  ],
})
