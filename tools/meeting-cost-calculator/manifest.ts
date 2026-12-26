import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["time"],
  icon: "users-round",
  relatedTools: [
    "meeting-time-planner",
    "hourly-to-salary-calculator",
    "work-hours-calculator",
    "freelance-rate-calculator",
  ],
  tags: [
    "meeting cost calculator",
    "recurring meetings",
    "person hours",
    "staff time",
    "hourly cost",
    "meeting budget",
    "labor cost",
    "time savings",
  ],
})
