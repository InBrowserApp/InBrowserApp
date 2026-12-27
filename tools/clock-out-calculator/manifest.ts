import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "clock3",
  relatedGroups: ["time-calculations"],
  relatedTools: [
    "work-hours-calculator",
    "time-to-decimal-converter",
    "time-diff-calculator",
    "overtime-pay-calculator",
  ],
  tags: [
    "clock out time",
    "shift end",
    "8 hour shift",
    "40 hour week",
    "lunch break",
    "clock in",
    "what time can I leave work",
    "punch out",
    "timesheet",
  ],
})
