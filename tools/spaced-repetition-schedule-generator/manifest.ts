import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "calendar-clock",
  relatedTools: [
    "flashcard-maker",
    "pomodoro-timer",
    "reading-plan-calculator",
    "ics-calendar-viewer",
  ],
  tags: [
    "spaced repetition schedule",
    "spaced practice",
    "study planner",
    "review dates",
    "revision timetable",
    "1 3 7 14 30",
    "exam revision",
    "study calendar",
    "active recall",
  ],
})
