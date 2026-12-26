import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "users-round",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "date-age-calculator",
    "countdown-to-date",
    "time-diff-calculator",
  ],
  tags: [
    "age difference calculator",
    "age gap",
    "birthday comparison",
    "who is older",
    "years months days",
    "date of birth",
    "siblings",
  ],
})
