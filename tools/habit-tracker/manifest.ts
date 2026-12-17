import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedTools: [
    "online-to-do-list",
    "pomodoro-timer",
    "printable-monthly-calendar",
    "online-notepad",
  ],
  tags: [
    "habit tracker",
    "daily habit tracker",
    "streak counter",
    "routine tracker",
    "monthly habit calendar",
    "daily check-in",
    "habit log",
  ],
})
