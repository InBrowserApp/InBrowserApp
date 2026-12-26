import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "bookmark",
  relatedTools: [
    "reading-speed-test",
    "habit-tracker",
    "pomodoro-timer",
    "epub-reader",
  ],
  tags: [
    "reading plan",
    "reading schedule",
    "pages per day",
    "book club",
    "study schedule",
    "reading goals",
    "finish a book",
  ],
})
