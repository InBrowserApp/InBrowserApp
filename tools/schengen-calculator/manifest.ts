import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  icon: "globe",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "date-age-calculator",
    "countdown-to-date",
    "time-zone-converter",
    "printable-yearly-calendar",
  ],
  tags: [
    "Schengen calculator",
    "90/180 day rule",
    "Schengen days remaining",
    "short stay calculator",
    "visa calculator",
    "90 days in 180",
    "Schengen travel planner",
    "entry and exit dates",
  ],
})
