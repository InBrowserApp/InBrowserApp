import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  relatedGroups: ["timers"],
  relatedTools: ["timer", "stopwatch", "pomodoro-timer", "metronome"],
  icon: "timer",
  tags: [
    "interval timer",
    "workout timer",
    "HIIT",
    "Tabata",
    "circuit training",
    "round timer",
    "work rest timer",
    "repeating countdown",
  ],
})
